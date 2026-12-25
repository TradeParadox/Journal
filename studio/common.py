"""Shared helpers: paths, candle data, browser, ffmpeg."""
import csv,json,os,shutil,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parent;OUT=ROOT/'out';OUT.mkdir(exist_ok=True)
def die(m): sys.exit('ERROR: '+m)
def ffmpeg():
    f=shutil.which('ffmpeg')
    if f: return f
    try:
        import imageio_ffmpeg;return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError: die('ffmpeg is missing. Run: bash studio/setup.sh')
def find(p,base=None):
    """Resolve a path given in a spec: next to the spec, in studio/, in inbox/ or data/."""
    for c in [Path(p)]+[Path(b)/p for b in (base,ROOT,ROOT/'inbox',ROOT/'data',ROOT.parent) if b]:
        if c.exists(): return c.resolve()
    die(f'file not found: {p}')
def candles(path,start=None,end=None):
    """CSV (open/high/low/close headers, TradingView and MT5 exports work) or JSON from read_chart.py."""
    path=Path(path)
    if path.suffix.lower()=='.json':
        d=json.load(open(path));c=d['candles'] if isinstance(d,dict) else d
    else:
        raw=open(path,encoding='utf-8-sig').read()
        try: dia=csv.Sniffer().sniff(raw[:3000],delimiters=',;\t')
        except csv.Error: dia=csv.excel
        rows=list(csv.DictReader(raw.splitlines(),dialect=dia))
        if not rows: die(f'{path.name} has no rows')
        key={k.strip().strip('<>').lower():k for k in rows[0] if k}
        def col(*n):
            for x in n:
                if x in key: return key[x]
            die(f'{path.name}: no {n[0]} column, found {list(key)}')
        o,h,l,c_=col('open','o'),col('high','h'),col('low','l'),col('close','c','close/last')
        tk=next((key[k] for k in('time','datetime','date','timestamp') if k in key),None);f=lambda v:float(v.replace(',',''))
        c=[dict(o=f(r[o]),h=f(r[h]),l=f(r[l]),c=f(r[c_]),t=r[tk] if tk else '') for r in rows]
    c=c[start or 0:end]
    for i,k in enumerate(c):
        if k['h']<max(k['o'],k['c'])-1e-9 or k['l']>min(k['o'],k['c'])+1e-9: die(f'{path.name}: candle {i} has a high/low inside its body')
    if len(c)<2: die(f'{path.name}: needs at least 2 candles')
    return c
