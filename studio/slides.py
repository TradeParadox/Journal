#!/usr/bin/env python3
"""Tools for SJ Trades lesson slides (1920x1080, one HTML <section> per slide, styled by studio/slides/deck.css).
  slides.py chart DATA [--marks marks.json]   candle chart as SVG + labels, 820x600, ready to paste in <div class="chart">
  slides.py logo corner|lotus|emblem [x] [y] [size]   background logo with rings; paste right after <section>
  slides.py check FOLDER [--logo URL]         renders every slide in FOLDER (deck.json order) and reports logos behind text and small text
marks.json: {"levels":[{"price":2664.8,"from":11,"to":27,"text":"Key level"}],"zones":[{"from":22,"to":24,"low":2659,"high":2664}],"labels":[{"i":23,"side":"below","text":"Manipulation"}]}
"""
import argparse,io,json,math,re
from pathlib import Path
from common import ROOT,OUT,candles,die,find
def chart(a):
    c=candles(find(a.data),a.start,a.stop);m=json.load(open(find(a.marks))) if a.marks else {};n=len(c);W,H,px,py=820,600,70,90;hi,lo=max(k['h'] for k in c),min(k['l'] for k in c)
    s=(W-2*px)/n;X=lambda i:px+(i+.5)*s;Y=lambda p:py+(hi-p)/((hi-lo) or 1)*(H-2*py);o='';t='';box=[(X(i)-s*.35,Y(k['h']),X(i)+s*.35,Y(k['l'])) for i,k in enumerate(c)]
    def put(text,opts,col='#ecd0fa'):
        w=len(text)*13.2;best=None
        for j,(x,y) in enumerate(opts):
            x=min(max(x,14),W-w-14);k=sum(10 for q in box if q[0]<x+w+6 and q[2]>x-6 and q[1]<y+28 and q[3]>y-4)+j*.5+(40 if y<8 or y>H-34 else 0)
            if best is None or k<best[0]: best=(k,x,y)
        k,x,y=best;box.append((x,y,x+w,y+24));k>=10 and print(f'note: "{text}" may touch a candle, check it')
        nonlocal t;t+=f'<p class="lb" style="left:{x:.0f}px;top:{y:.0f}px;line-height:1;color:{col}">{text}</p>\n';return x+w/2,y
    for z in m.get('zones',[]): o+=f'<rect x="{X(z["from"]-.5):.1f}" y="{Y(z["high"]):.1f}" width="{(z["to"]-z["from"]+1)*s:.1f}" height="{Y(z["low"])-Y(z["high"]):.1f}" fill="#ffdbe3" fill-opacity=".34" stroke="#f6b4c4" stroke-opacity=".75" stroke-width="1.4"/>'
    for i,k in enumerate(c):
        up=k['c']>=k['o'];w=s*.62;o+=f'<line x1="{X(i):.1f}" x2="{X(i):.1f}" y1="{Y(k["h"]):.1f}" y2="{Y(k["l"]):.1f}" stroke="#b58bcb" stroke-width="2.2"/><rect x="{X(i)-w/2:.1f}" y="{Y(max(k["o"],k["c"])):.1f}" width="{w:.1f}" height="{max(3,abs(Y(k["o"])-Y(k["c"]))):.1f}" rx="1.5" fill="{"#d9a8ee" if up else "#6a3a80"}"{"" if up else " stroke=\"#b58bcb\" stroke-width=\"1.6\""}/>'
    for l in m.get('levels',[]):
        x0,x1,y=X(l['from']),X(l.get('to',n-1)),Y(l['price']);f=l.get('kind')=='fvg';o+=f'<line x1="{x0:.1f}" x2="{x1:.1f}" y1="{y:.1f}" y2="{y:.1f}" '+('stroke="#8ec5ff" stroke-width="3.4"/>' if f else 'stroke="#c3a2d0" stroke-width="1.7" stroke-dasharray="7 6"/>')
        if l.get('text'): w=len(l['text'])*13.2;put(l['text'],[(q,y+d) for d in(-32,10) for q in(x0,(x0+x1-w)/2,x1-w)])
    for l in m.get('labels',[]):
        i=l['i'];up=l.get('side','above')=='above';y=Y(c[i]['h'] if up else c[i]['l']);w=len(l['text'])*13.2;d=-1 if up else 1
        tx,ty=put(l['text'],[(X(i)-w/2+q,y+d*g-(24 if up else 0)) for g in(64,100,140) for q in(0,-w*.6,w*.6)],'#f6b4c4');o+=f'<line x1="{min(max(X(i),tx-w/2+8),tx+w/2-8):.1f}" y1="{ty+(28 if up else -6):.1f}" x2="{X(i):.1f}" y2="{y+d*12:.1f}" stroke="#c3a2d0" stroke-width="1.6"/><circle cx="{X(i):.1f}" cy="{y+d*12:.1f}" r="4" fill="#ecd0fa"/>'
    f=OUT/f'{a.name}.html';f.write_text(f'<svg width="{W}" height="{H}" viewBox="0 0 {W} {H}">{o}</svg>\n{t}');print('saved',f)
def art(kind,x=None,y=None,w=None,src='LOGO_URL'):
    dx,dy,dw={'corner':(1842,64,440),'lotus':(960,1080,420),'emblem':(530,775,300)}[kind];x,y,w=x or dx,y or dy,w or dw;em=kind=='emblem';r1,r2,hl=(w*.56,w*.66,w*.68) if em else (w*.62,w*.74,w*.72);dots={'corner':(118,152),'lotus':(-128,-52),'emblem':(-150,30)}[kind];by=y+.1*w if em else y;R=int(max(r2,hl)+12);g=f'wg{int(x)}{int(y)}'
    s=f'<svg class="wm" width="{2*R}" height="{2*R}" viewBox="{-R} {-R} {2*R} {2*R}" style="left:{x-R:.0f}px;top:{y-R:.0f}px;width:{2*R}px;height:{2*R}px"><defs><radialGradient id="{g}"><stop offset="0" stop-color="#9664af" stop-opacity=".5"/><stop offset=".55" stop-color="#9664af" stop-opacity=".18"/><stop offset="1" stop-color="#9664af" stop-opacity="0"/></radialGradient></defs><circle r="{hl:.0f}" fill="url(#{g})"/><circle r="{r1:.1f}" fill="none" stroke="#c3a2d0" stroke-opacity=".38" stroke-width="1.5"/><circle r="{r2:.1f}" fill="none" stroke="#c3a2d0" stroke-opacity=".5" stroke-width="2.5" stroke-dasharray="2 12" stroke-linecap="round"/>'
    for d in dots: s+=f'<circle cx="{r1*math.cos(math.radians(d)):.1f}" cy="{r1*math.sin(math.radians(d)):.1f}" r="6" fill="#ecd0fa" fill-opacity=".85"/>'
    return s+f'</svg>\n<img class="wm" src="{src}" alt="" width="{w:.0f}" height="{w:.0f}" style="left:{x-w/2:.0f}px;top:{by-.63*w:.0f}px;width:{w:.0f}px;height:{w:.0f}px;opacity:{.6 if em else .5};transform-origin:50% 63%;transform:rotate({225 if kind=="corner" else 0}deg)">'
JS='''()=>{const T=[],small=[],s=document.querySelector('section');const solid=e=>{const c=getComputedStyle(e),m=c.backgroundColor.match(/[\\d.]+/g);return m&&(m.length<4||+m[3]>.9)&&e.offsetWidth>300};const w=document.createTreeWalker(s,4);let n;while(n=w.nextNode()){if(!n.textContent.trim())continue;let a=n.parentElement,h=0;if(a.closest('aside'))continue;const z=parseFloat(getComputedStyle(a).fontSize);if(z<24)small.push(n.textContent.trim().slice(0,40)+' ('+z+'px)');for(;a&&a!=s;a=a.parentElement)if(solid(a))h=1;if(h)continue;const g=document.createRange();g.selectNodeContents(n);for(const r of g.getClientRects())T.push([r.x,r.y,r.width,r.height,n.textContent.trim().slice(0,40)])}return{T,small}}'''
def check(a):
    import numpy as np
    from PIL import Image
    from playwright.sync_api import sync_playwright
    d=find(a.folder);dj=d/'deck.json';order=json.load(open(dj))['order'] if dj.exists() else [p.stem for p in sorted((d/'slides').glob('*.html'))]
    css=(d/'deck.css' if (d/'deck.css').exists() else ROOT/'slides/deck.css').read_text();logo=(ROOT/'brand/logo-mark-dark.svg').as_uri();o=OUT/'slides';o.mkdir(exist_ok=True);bad=0
    with sync_playwright() as p:
        b=p.chromium.launch()
        for i,s in enumerate(order,1):
            h=re.sub(r'<aside>.*?</aside>','',(d/'slides'/f'{s}.html').read_text(),flags=re.S);h=re.sub(r'src="(LOGO_URL|/_blob/[^"]+)"',f'src="{logo}"',h);f=o/f'.{s}.html';f.write_text(f'<!doctype html><meta charset=utf-8><style>@font-face{{font-family:"Hanken Grotesk";font-weight:400 600;src:url({(ROOT/"brand/fonts/hanken-grotesk-latin-500-normal.woff2").as_uri()})}}@font-face{{font-family:"Hanken Grotesk";font-weight:700 900;src:url({(ROOT/"brand/fonts/hanken-grotesk-latin-800-normal.woff2").as_uri()})}}body{{margin:0;counter-reset:page {i-1}}}{css} section{{box-sizing:border-box;width:1920px;height:1080px;position:relative;overflow:hidden}}</style>{h}')
            pg=b.new_page(viewport=dict(width=1920,height=1080));pg.goto(f.as_uri());pg.evaluate('document.fonts.ready');pg.wait_for_timeout(150);r=pg.evaluate(JS);png=pg.screenshot(path=str(o/f'{i:02d}-{s}.png'));A=np.array(Image.open(io.BytesIO(png)).convert('L')).astype(int);pg.add_style_tag(content='.wm{display:none!important}');B=np.array(Image.open(io.BytesIO(pg.screenshot())).convert('L')).astype(int);D=abs(A-B);pg.close();f.unlink()
            for x,y,w,h_,t in r['T']+[[128,985,470,30,'footer'],[1750,985,45,30,'page number']]:
                q=D[max(0,int(y)):int(y+h_),max(0,int(x)):int(x+w)]
                if q.size and q.max()>9: bad+=1;print(f'slide {i} {s}: logo is behind "{t}"')
                if w and(x<0 or y<0 or x+w>1921 or y+h_>1081): bad+=1;print(f'slide {i} {s}: "{t}" runs off the slide')
            for t in r['small']: bad+=1;print(f'slide {i} {s}: small text {t}')
        b.close()
    print(f'{len(order)} slides rendered to {o}, {bad} problem(s)')
if __name__=='__main__':
    p=argparse.ArgumentParser();q=p.add_subparsers(dest='cmd',required=True);x=q.add_parser('chart');x.add_argument('data');x.add_argument('--marks');x.add_argument('--name',default='chart');x.add_argument('--start',type=int);x.add_argument('--stop',type=int)
    x=q.add_parser('logo');x.add_argument('kind',choices=['corner','lotus','emblem']);x.add_argument('pos',nargs='*',type=float);x.add_argument('--src',default='LOGO_URL');x=q.add_parser('check');x.add_argument('folder');a=p.parse_args()
    if a.cmd=='chart': chart(a)
    elif a.cmd=='logo': print(art(a.kind,*a.pos,src=a.src))
    else: check(a)
