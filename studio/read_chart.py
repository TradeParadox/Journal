#!/usr/bin/env python3
"""Reads candles out of a chart picture or a PDF page, so your own example can be redrawn and animated.
  python3 studio/read_chart.py inbox/lesson.pdf --page 6 --box 0.25,0.18,0.75,0.82 --name amd
  python3 studio/read_chart.py inbox/tradingview.png --bull 089981 --bear f23645 --name gold --price 120=2680 --price 900=2640
--bull/--bear: body colours (default: white and black bodies, as in the lesson PDFs). --box: part of the picture, as fractions.
--price PIXEL_Y=PRICE twice turns heights into real prices; without it the numbers only keep the shape.
Always compare the check picture with the original before using the result.
"""
import argparse,json
import numpy as np,cv2
from PIL import Image,ImageDraw
from common import OUT,ROOT,die,find
a=argparse.ArgumentParser();a.add_argument('file');a.add_argument('--page',type=int,default=1);a.add_argument('--box');a.add_argument('--bull');a.add_argument('--bear');a.add_argument('--name',default='chart');a.add_argument('--tol',type=int,default=60);a.add_argument('--price',action='append',default=[]);a=a.parse_args()
f=find(a.file)
if f.suffix.lower()=='.pdf':
    import pypdfium2;im=pypdfium2.PdfDocument(str(f))[a.page-1].render(scale=300/72).to_pil().convert('RGB')
else: im=Image.open(f).convert('RGB')
oy=0
if a.box: x0,y0,x1,y1=[float(v) for v in a.box.split(',')];oy=int(y0*im.height);im=im.crop((int(x0*im.width),oy,int(x1*im.width),int(y1*im.height)))
k=1
if im.width<1600: k=int(np.ceil(1600/im.width));im=im.resize((im.width*k,im.height*k),Image.NEAREST)
A=np.array(im).astype(int);H,W,_=A.shape;lum=A.mean(2);sat=A.max(2)-A.min(2);out=[]
def comps(m):
    n,_,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=4);return st[1:]
if a.bull or a.bear:
    if not(a.bull and a.bear): die('give both --bull and --bear')
    near={t:np.abs(A-np.array([int(h.lstrip('#')[i:i+2],16) for i in(0,2,4)])).sum(2)<a.tol for t,h in(('bull',a.bull),('bear',a.bear))};ink=near['bull']|near['bear'];bod=[]
    for t,m in near.items():
        o=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((1,max(4,2*k+1)),np.uint8));bod+=[(t,*st) for st in comps(o) if st[2]>=4 and st[4]/(st[2]*st[3])>.7]
    wm={t:near[t] for t in near}
else:
    neu=sat<16;dark=(lum<150)&neu;bod=[('bull',x-3,y-3,w+6,h+6,ar) for x,y,w,h,ar in comps(neu&(lum>=215)) if x>0 and y>0 and x+w<W and y+h<H and ar>25 and w>=7 and h>=3 and ar/(w*h)>.8 and w<W*.3 and h<H*.9]
    o=cv2.morphologyEx(((lum<110)&neu).astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,7),np.uint8));bod+=[('bear',*st) for st in comps(o) if st[4]/(st[2]*st[3])>.75 and st[2]>=7 and st[3]>=4];wm=dict(bull=dark,bear=dark)
if not bod: die('no candles found; check --box and the body colours')
mw=np.median([b[3] for b in bod]);bod=[b for b in bod if .5*mw<=b[3]<=1.8*mw]
for t,x,y,w,h,_ in bod:
    cx=int(x+w/2);band=wm[t][:,max(cx-3,0):cx+4].any(1);top,bot=y,y+h;g=0;yy=y
    while yy>0 and g<=5:
        yy-=1;g=0 if band[yy] else g+1
        if band[yy]: top=yy
    g=0;yy=y+h
    while yy<H-1 and g<=5:
        yy+=1;g=0 if band[yy] else g+1
        if band[yy]: bot=yy
    out.append((cx,t,int(top),int(y),int(y+h),int(bot),int(w)))
out.sort();ded=[]
for c in out:
    if ded and c[0]-ded[-1][0]<mw*.5: ded[-1]=max(ded[-1],c,key=lambda q:q[4]-q[3])
    else: ded.append(c)
if a.price:
    if len(a.price)!=2: die('give --price exactly twice')
    (p0,v0),(p1,v1)=[[float(v) for v in s.split('=')] for s in a.price];V=lambda y:v0+((y/k+oy)-p0)*(v1-v0)/(p1-p0)
else: V=lambda y:(H-y)/H*100
R=lambda y:round(V(y),4);cs=[dict(o=R(b1 if t=='bull' else b0),c=R(b0 if t=='bull' else b1),h=R(min(tp,b0)),l=R(max(bt,b1))) for _,t,tp,b0,b1,bt,_ in ded]
o=ROOT/'inbox'/f'{a.name}.json';json.dump(dict(source=f.name,real_prices=bool(a.price),candles=cs),open(o,'w'),indent=0)
S=Image.new('RGB',(W,H*2),'#1d1026');S.paste(im,(0,0));d=ImageDraw.Draw(S)
for i,(cx,t,tp,b0,b1,bt,w) in enumerate(ded): d.line((cx,H+tp,cx,H+bt),fill='#b58bcb',width=4);d.rectangle((cx-w//2,H+b0,cx+w//2,H+b1),fill='#d9a8ee' if t=='bull' else '#6a3a80',outline='#b58bcb');i%5==0 and d.text((cx-6,H*2-26),str(i),fill='#ecd0fa',font_size=22)
c=OUT/f'{a.name}-check.jpg';S.save(c,quality=90);print(f'{len(cs)} candles -> {o}\ncompare original (top) with redraw (bottom): {c}')
