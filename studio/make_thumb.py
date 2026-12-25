#!/usr/bin/env python3
"""Thumbnail for YouTube (1280x720), Shorts (1080x1920) and Instagram posts (1080x1350).
  python3 studio/make_thumb.py --line1 "Phases of" --line2 "Price" --kicker "Module 01" --data example-candles.csv --name phases
  --image chart.png uses your screenshot in place of drawn candles. Telugu text works.
"""
import argparse,base64,html
from pathlib import Path
from common import ROOT,OUT,candles,find
from playwright.sync_api import sync_playwright
a=argparse.ArgumentParser();[a.add_argument('--'+k,default='') for k in('line1','line2','kicker','chip','data','image')];a.add_argument('--name',default='thumb');a.add_argument('--start',type=int);a.add_argument('--stop',type=int);a.add_argument('--sizes',default='youtube,shorts,post');a=a.parse_args()
if not (a.line1 or a.line2): raise SystemExit('ERROR: give --line1 and/or --line2')
b64=lambda f:base64.b64encode(Path(f).read_bytes()).decode();F=ROOT/'brand/fonts'
face=lambda n,w,f:f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{b64(F/f)})}}"
faces=face('H',600,'hanken-grotesk-latin-600-normal.woff2')+face('H',800,'hanken-grotesk-latin-800-normal.woff2')+face('T',600,'noto-sans-telugu-telugu-600-normal.woff2')+face('T',800,'noto-sans-telugu-telugu-700-normal.woff2')
logo='data:image/svg+xml;base64,'+b64(ROOT/'brand/logo-mark-dark.svg')
def svg(c,w,h):
    hi,lo=max(k['h'] for k in c),min(k['l'] for k in c);Y=lambda p:(hi-p)/(hi-lo)*(h-20)+10;s=w/len(c);o=''
    for i,k in enumerate(c):
        x=(i+.5)*s;up=k['c']>=k['o'];y=Y(max(k['o'],k['c']));o+=f'<line x1="{x:.1f}" x2="{x:.1f}" y1="{Y(k["h"]):.1f}" y2="{Y(k["l"]):.1f}" stroke="#b58bcb" stroke-width="{max(2,s*.09):.1f}"/><rect x="{x-s*.31:.1f}" y="{y:.1f}" width="{s*.62:.1f}" height="{max(4,abs(Y(k["o"])-Y(k["c"]))):.1f}" rx="{s*.08:.1f}" fill="{"#d9a8ee" if up else "#4b2560"}" stroke="{"none" if up else "#b58bcb"}" stroke-width="2"/>'
    return f'<svg width="{w}" height="{h}">{o}</svg>'
SZ=dict(youtube=(1280,720),shorts=(1080,1920),post=(1080,1350));e=html.escape
with sync_playwright() as p:
    b=p.chromium.launch()
    for n in a.sizes.split(','):
        W,H=SZ[n];wide=n=='youtube';cw,ch=(600,500) if wide else (900,620 if n=='shorts' else 470)
        if a.image: f=find(a.image);art=f'<img src="data:image/{"png" if f.suffix.lower()==".png" else "jpeg"};base64,{b64(f)}" style="width:{cw}px;height:{ch}px;object-fit:cover;border-radius:28px;border:3px solid #c3a2d0">'
        elif a.data: art=svg(candles(find(a.data),a.start,a.stop),cw,ch)
        else: art=''
        R=(300,240) if wide else (330,250);top,big=(34 if wide else 46),(122 if wide else 170)
        mark=lambda pos:f'<div class="mark" style="{pos};opacity:{.45 if art else 1};width:{R[0]*2}px;height:{R[0]*2}px"><i style="inset:{R[0]-R[1]}px"></i><i class="d"></i><img src="{logo}" style="width:{int(R[1]*1.62)}px"></div>'
        box=f'right:40px;top:{(H-ch)//2+30}px' if wide else f'left:{(W-cw)//2}px;bottom:{330 if n=="shorts" else 120}px'
        mk=(f'right:{40+cw//2-R[0]}px;top:{H//2-R[0]}px' if wide else f'left:{W//2-R[0]}px;bottom:{330 if n=="shorts" else 60}px') if not art else ('right:-150px;top:-250px' if wide else 'right:-190px;top:-190px')
        txt='left:64px;top:0;bottom:0;width:%dpx;display:flex;flex-direction:column;justify-content:center;padding-top:70px'%(590 if art else 640) if wide else f'left:80px;right:80px;top:{430 if n=="shorts" else 230}px'
        pg=b.new_page(viewport=dict(width=W,height=H));pg.set_content(f'''<meta charset=utf-8><style>{faces}*{{box-sizing:border-box;margin:0}}body{{width:{W}px;height:{H}px;overflow:hidden;position:relative;font-family:H,T,sans-serif;color:#f5efe6;background:radial-gradient(900px 800px at {"76% 46%" if wide else "60% 62%"},rgba(150,100,175,.6),transparent 70%),linear-gradient(155deg,#12091a,#170c1e 50%,#2a1640)}}
.br{{position:absolute;left:64px;top:44px;display:flex;align-items:center;gap:14px;font-weight:800;font-size:28px;letter-spacing:.2em}}.br img{{width:62px}}.k{{font-size:{top}px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#c3a2d0;margin-bottom:18px}}
.l{{font-weight:800;line-height:1.08;white-space:nowrap;width:max-content}}.l.n{{letter-spacing:-.045em}}.l2{{background:linear-gradient(95deg,#ecd0fa,#f6b4c4);-webkit-background-clip:text;color:transparent;padding:0 .06em .12em 0}}
.chip{{display:inline-block;margin-top:26px;padding:14px 32px;border-radius:99px;font-weight:800;font-size:{top-6}px;color:#170c1e;background:linear-gradient(95deg,#ecd0fa,#f6b4c4);width:max-content}}.art{{position:absolute;filter:drop-shadow(0 0 34px rgba(217,168,238,.4))}}
.mark{{position:absolute;display:grid;place-items:center;filter:drop-shadow(0 0 50px rgba(195,162,208,.5))}}.mark i{{position:absolute;border:2.5px solid rgba(195,162,208,.6);border-radius:50%}}.mark .d{{inset:0;border:4px dotted rgba(195,162,208,.5)}}</style>
{mark(mk)}<div class=art style="{box}">{art}</div><div class=br><img src="{logo}">SJ TRADES</div>
<div style="position:absolute;{txt}">{f"<div class=k>{e(a.kicker)}</div>" if a.kicker else ""}{"".join(f'<div class="l {"" if any(chr(0xc00)<=c<=chr(0xc7f) for c in t) else "n"} {"l2" if i else ""}" style="font-size:{big}px">{e(t)}</div>' for i,t in enumerate((a.line1,a.line2)) if t)}{f"<div class=chip>{e(a.chip)}</div>" if a.chip else ""}</div>''')
        pg.evaluate("async m=>{await document.fonts.ready;for(const l of document.querySelectorAll('.l')){let z=parseFloat(l.style.fontSize);while(l.scrollWidth>m&&z>40)l.style.fontSize=(z-=3)+'px'}}",(590 if art else 640) if wide else W-160)
        pg.wait_for_timeout(200);o=OUT/f'{a.name}-{n}.jpg';pg.screenshot(path=str(o),type='jpeg',quality=94);pg.close();print('saved',o)
    b.close()
