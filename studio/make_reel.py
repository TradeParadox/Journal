#!/usr/bin/env python3
"""Spec file -> finished 1080x1920 reel.
  python3 studio/make_reel.py studio/specs/example-reel.json --preview   contact sheet only (seconds)
  python3 studio/make_reel.py studio/specs/example-reel.json             full video with sound
"""
import argparse,base64,io,json,math,subprocess,sys,wave,re
from multiprocessing import Process
from pathlib import Path
import numpy as np
from common import ROOT,OUT,candles,die,ffmpeg,find
SR=44100
DUR=dict(hook=3.6,points=6.5,chart=9,stats=5,image=5,outro=4.2)
def pcm(path):
    r=subprocess.run([ffmpeg(),'-v','error','-i',str(path),'-af','loudnorm=I=-15:TP=-1.5:LRA=9','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True)
    if r.returncode: die('cannot read voice file: '+r.stderr.decode()[-200:])
    return np.frombuffer(r.stdout,np.float32).copy()
def pauses(x):
    """Middle and length of every pause of 0.18 s or more."""
    n=SR//100;e=np.sqrt(np.convolve((x[:len(x)//n*n].reshape(-1,n)**2).mean(1),np.ones(3)/3,'same'));q=e<max(.004,np.percentile(e,90)*.09);out=[];s=None
    for i,v in enumerate(list(q)+[False]):
        if v and s is None: s=i
        if not v and s is not None:
            if i-s>=18: out.append(((s+i)/200,(i-s)/100))
            s=None
    return out
def timing(sp,voice):
    sc=sp['scenes'];t=0
    if voice is not None:
        L=len(voice)/SR;w=[len(s.get('say','')) for s in sc];first=next((i for i,k in enumerate(w) if k),None)
        if first is None: die('a voice file is set, but no scene has "say" text, so scenes cannot be timed')
        ps=pauses(voice);t=0;acc=0;tot=sum(w)
        for i,s in enumerate(sc):
            s['a']=t
            if not w[i]: s['b']=t+s.get('dur',DUR[s['type']]) if i==len(sc)-1 else die(f'scene {i+1} has no "say" text; with a voice only the last scene may be silent')
            else:
                acc+=w[i];g=acc/tot*L
                if 'end' in s: g=s['end']
                elif acc<tot:
                    c=[p for p in ps if abs(p[0]-g)<max(1.5,.05*L) and p[0]>t+.8]
                    if c: g=max(c,key=lambda p:min(p[1],.9)*1.2-abs(p[0]-g)*.35)[0]
                    else: print(f'note: no pause found near the end of scene {i+1}; set "end" on it if it looks early or late')
                else: g=L+.35
                s['b']=g
            if s['b']-s['a']<.8: die(f'scene {i+1} is only {s["b"]-s["a"]:.1f}s long')
            t=s['b']
    else:
        for s in sc:
            d=s.get('dur') or max(DUR[s['type']],len(s.get('say',''))/14.5);s['a']=t;t+=d;s['b']=t
    sp['dur']=round(t+.25,3);sc[-1]['b']=sp['dur']
    cap=[]
    for s in sc:
        ws=s.get('say','').split()
        if not ws or s['type']=='outro': continue
        ch=[]
        for z in re.split(r'(?<=[.!?।])\s+',' '.join(ws)): # balanced pieces, never one stray word
            q=z.split();k=max(1,math.ceil(len(z)/30));goal=len(z)/k;l=[]
            for i,x in enumerate(q):
                l.append(x)
                if len(' '.join(l))>=goal-3 and len(q)-i-1>=2 and k>1: ch.append(' '.join(l));l=[];k-=1
            if l: ch.append(' '.join(l))
        tot=sum(map(len,ch));x=s['a']+.12;span=s['b']-s['a']-.3
        for c in ch: e=x+span*len(c)/tot;cap.append(dict(a=round(x,3),b=round(e,3),text=c));x=e
    sp['captions']=cap if sp.get('subtitles',True) else [];return cap
def load(path):
    p=Path(path).resolve();sp=json.load(open(p));sp['logo']='data:image/svg+xml;base64,'+base64.b64encode((ROOT/'brand/logo-mark-dark.svg').read_bytes()).decode()
    for i,s in enumerate(sp['scenes'],1):
        if s.get('type') not in DUR: die(f'scene {i}: type must be one of {list(DUR)}')
        if s['type']=='chart':
            if 'data' in s: s['candles']=candles(find(s['data'],p.parent),s.get('start'),s.get('stop'))
            n=len(s.get('candles',[]));n or die(f'scene {i}: chart needs "data" or "candles"')
            for k in s.get('levels',[])+s.get('zones',[])+s.get('labels',[]):
                for f in('i','from','to'):
                    if f in k and not 0<=k[f]<n: die(f'scene {i}: {k.get("text","mark")} points at candle {k[f]}, but there are only 0 to {n-1}')
            for k in s.get('levels',[]): # price can be a number, or "low@12" / "high@12"
                if isinstance(k['price'],str): w,j=k['price'].split('@');k['price']=s['candles'][int(j)][w[0]]
        if s['type']=='image':
            f=find(s['src'],p.parent);m='png' if f.suffix.lower()=='.png' else 'jpeg';s['url']=f'data:image/{m};base64,'+base64.b64encode(f.read_bytes()).decode()
    return p,sp
def page(p,sp):
    b=p.chromium.launch();pg=b.new_page(viewport=dict(width=1080,height=1920));err=[];pg.on('pageerror',lambda e:err.append(str(e)));pg.goto((ROOT/'engine/player.html').as_uri());pg.evaluate('s=>boot(s)',sp);return b,pg,err
def shot(pg,t,q=.94): return base64.b64decode(pg.evaluate(f"()=>{{draw({t});return cv.toDataURL('image/jpeg',{q})}}").split(',')[1])
def part(sp,a,b,fps,out):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        br,pg,err=page(p,sp);f=subprocess.Popen([ffmpeg(),'-y','-v','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','16','-pix_fmt','yuv420p',str(out)],stdin=subprocess.PIPE)
        for i in range(a,b): f.stdin.write(shot(pg,i/fps))
        f.stdin.close();rc=f.wait();br.close()
        if err or rc: print(err);sys.exit(1)
def sound(sp,voice,path):
    N=int(sp['dur']*SR);rg=np.random.default_rng(4);sfx=np.zeros(N);tm=lambda d:np.arange(int(d*SR))/SR
    def noise(d,f0,f1,q=3):
        n=int(d*SR);F=np.fft.rfft(rg.standard_normal(n));fr=np.fft.rfftfreq(n,1/SR)+1e-9;o=np.zeros(n)
        for i,c in enumerate(np.geomspace(f0,f1,8)): o+=np.fft.irfft(F*np.exp(-(np.log(fr/c)**2)*q*q/2),n)*np.exp(-((np.linspace(0,1,n)-i/7)**2)/.03)
        return o/np.abs(o).max()
    def add(x,t,db):
        i=max(0,int(t*SR));j=min(N,i+len(x))
        if i<j: sfx[i:j]+=x[:j-i]*10**(db/20)
    def whoosh(): x=noise(.7,350,5200);return x*np.sin(np.linspace(0,np.pi,len(x)))**2
    def pop(): t=tm(.14);return np.sin(2*np.pi*np.cumsum(520*np.exp(-t*14)+260)/SR)*np.exp(-t/.05)
    def tick(): t=tm(.04);return np.sin(2*np.pi*2100*t)*np.exp(-t/.007)
    def boom(): t=tm(1.1);return np.sin(2*np.pi*np.cumsum(95*np.exp(-t*3.5)+38)/SR)*np.exp(-t/.35)
    def chime(): t=tm(1.6);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*r) for f,a,r in((1175,.5,3),(1568,.35,3.6),(2349,.2,5)))
    for i,s in enumerate(sp['scenes']):
        a,d=s['a'],s['b']-s['a']
        if i: add(whoosh(),a-.35,-17)
        if s['type']=='hook': add(boom(),.35,-10)
        if s['type']=='outro': add(chime(),a+.5,-15);add(boom(),a+.05,-14)
        if s['type']=='points':
            n=len(s.get('points',[]));st=min(2,(d-1.6)/max(1,n));[add(pop(),a+.65+k*st,-14) for k in range(n)]
        if s['type']=='stats': [add(pop(),a+.6+k*.35,-14) for k in range(len(s.get('items',[])))]
        if s['type']=='chart':
            n=len(s['candles']);B=s.get('build',.5)*d;ts=np.linspace(.3,B,min(n,int((B-.3)*9)+1));[add(tick(),a+x,-27) for x in ts]
            m=s.get('levels',[])+s.get('zones',[])+s.get('labels',[]);[add(pop(),a+(k['at']*d if 'at' in k else B+.35+j*max(.3,(d-B-1.2)/len(m))),-13) for j,k in enumerate(m)]
    t=np.arange(N)/SR;pad=np.zeros(N)
    if sp.get('music',True):
        for k in range(int(sp['dur']//5)+1):
            a,b=int(k*5*SR),min(N,int((k*5+6)*SR))
            if a>=N: break
            e=np.sin(np.linspace(0,np.pi,b-a))**.8
            for f in((110,164.8,220,261.6),(87.3,130.8,174.6,220),(130.8,164.8,196,261.6),(98,146.8,196,246.9))[k%4]:
                for dt in(-.4,.4): pad[a:b]+=np.sin(2*np.pi*(f+dt)*t[a:b])*e*.12
        pad*=10**((-21 if voice is None else -28)/20)*np.minimum(1,np.minimum(t/1.2,(sp['dur']-t)/1.5))
    v=np.zeros(N)
    if voice is not None: v[:min(N,len(voice))]=voice[:N]
    n=SR//4;env=np.clip(np.convolve(np.abs(v),np.ones(n)/n,'same')*6,0,1) if voice is not None else 0
    x=np.tanh((v+pad*(1-.4*env)+sfx*(1-.3*env))*1.0);x*=min(1,.95/np.abs(x).max()) if voice is not None else min(4,.8/np.abs(x).max());f=int(.4*SR);x[-f:]*=np.linspace(1,0,f)
    with wave.open(str(path),'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
def main():
    ap=argparse.ArgumentParser();ap.add_argument('spec');ap.add_argument('--preview',action='store_true');ap.add_argument('--fps',type=int,default=30);ap.add_argument('--jobs',type=int,default=2);ap.add_argument('--at',type=float,help='save one frame at this second');a=ap.parse_args()
    src,sp=load(a.spec);voice=pcm(find(sp['voice'],src.parent)) if sp.get('voice') else None;cap=timing(sp,voice);name=sp.get('name') or src.stem
    print('scenes: '+', '.join(f"{i} {s['type']} {s['a']:.1f}-{s['b']:.1f}s" for i,s in enumerate(sp['scenes'],1)))
    if a.preview or a.at is not None:
        from PIL import Image
        from playwright.sync_api import sync_playwright
        ts=[a.at] if a.at is not None else [s['a']+(s['b']-s['a'])*f for s in sp['scenes'] for f in(.3,.65,.93)]
        with sync_playwright() as p:
            b,pg,err=page(p,sp);im=[Image.open(io.BytesIO(shot(pg,t))) for t in ts];[print('note: label',w) for w in pg.evaluate('window.WARN||[]')];b.close()
        if err: die('; '.join(err[:3]))
        if a.at is not None: o=OUT/f'{name}-{a.at:g}s.jpg';im[0].save(o,quality=93)
        else:
            c=6;w,h=320,569;S=Image.new('RGB',(c*w,-(-len(im)//c)*h))
            for i,k in enumerate(im): S.paste(k.resize((w,h)),(i%c*w,i//c*h))
            o=OUT/f'{name}-preview.jpg';S.save(o,quality=92)
        print('saved',o);return
    n=math.ceil(sp['dur']*a.fps);j=max(1,min(a.jobs,n//30+1));e=[round(i*n/j) for i in range(j+1)];tmp=[OUT/f'.{name}-{i}.mp4' for i in range(j)]
    ps=[Process(target=part,args=(sp,e[i],e[i+1],a.fps,tmp[i])) for i in range(j)];[p.start() for p in ps];[p.join() for p in ps]
    if any(p.exitcode for p in ps): die('rendering failed')
    wav=OUT/f'.{name}.wav';sound(sp,voice,wav);lst=OUT/f'.{name}.txt';lst.write_text(''.join(f"file '{p.name}'\n" for p in tmp));o=OUT/f'{name}.mp4'
    r=subprocess.run([ffmpeg(),'-y','-v','error','-f','concat','-safe','0','-i',str(lst),'-i',str(wav),'-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(o)])
    if r.returncode: die('joining failed')
    for f in tmp+[wav,lst]: f.unlink()
    if cap:
        ft=lambda t:f'{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t%1*1000):03d}'
        (OUT/f'{name}.srt').write_text(''.join(f"{i}\n{ft(k['a'])} --> {ft(k['b'])}\n{k['text']}\n\n" for i,k in enumerate(cap,1)),encoding='utf-8')
    print(f'saved {o} ({sp["dur"]:.1f}s, {o.stat().st_size/1048576:.1f} MB)')
if __name__=='__main__': main()
