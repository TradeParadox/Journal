/* SJ Trades: header, footer, cursor, line drawings and movement shared by every page. */
var SJ=(function(){
var $=function(i){return document.getElementById(i)},D=document,R=D.documentElement,CFG=window.SITE||{},SOC=window.SOCIAL||{};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
function cl(v){return v<0?0:v>1?1:v}function ez(x){return x*x*(3-2*x)}function damp(a,b,k,dt){return a+(b-a)*(1-Math.exp(-k*dt/1000))}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function all(q,r){return [].slice.call((r||D).querySelectorAll(q))}
var EX=/[?&]example\b/.test(location.search),PV=/[?&]preview\b/.test(location.search)&&(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)||/-sreejith-trade-paradox\.vercel\.app$/.test(location.hostname));
R.classList.add('rdy');
function light(){return R.getAttribute('data-look')==='light'}
var ICON={whatsapp:'<svg viewBox="0 0 24 24"><path d="M12 2.500a9.5 9.5 0 0 0-8.2 14.300L2.5 21.500l4.8-1.250A9.5 9.5 0 1 0 12 2.500Zm-4 6.800h8v1.800H8Zm0 3.600h5.500v1.800H8Z"/></svg>',instagram:'<svg viewBox="0 0 24 24"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.500v9a5.5 5.5 0 0 1-5.5 5.500h-9A5.5 5.5 0 0 1 2 16.500v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.500v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.500v-9A3.5 3.5 0 0 0 16.5 4Zm4.5 3.200a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.600Zm0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.600Zm5.2-3.400a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.200Z"/></svg>',youtube:'<svg viewBox="0 0 24 24"><path d="M23 7.200a3 3 0 0 0-2.1-2.100C19 4.6 12 4.6 12 4.600s-7 0-8.9.5A3 3 0 0 0 1 7.200C.5 9.1.5 12 .5 12s0 2.9.5 4.800a3 3 0 0 0 2.1 2.100c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.100c.5-1.9.5-4.8.5-4.800s0-2.9-.5-4.800ZM9.8 15.500v-7l6 3.500Z"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M18.901 1.153h3.680l-8.040 9.190L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.830L0 1.154h7.594l5.243 6.932ZM17.610 20.644h2.039L6.486 3.240H4.298Z"/></svg>',telegram:'<svg viewBox="0 0 24 24"><path d="M21.8 3.3 2.6 10.700c-1.3.5-1.3 1.3-.2 1.600l4.9 1.5 1.9 5.800c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.3 4.8 3.500c.9.5 1.5.2 1.8-.8l3.2-15.100c.3-1.3-.5-1.9-1.3-1.500ZM8.5 13.200l9.4-5.900c.4-.3.8-.1.5.2l-7.8 7-.3 3.200Z"/></svg>',discord:'<svg viewBox="0 0 24 24"><path d="M20.3 4.400A19.8 19.8 0 0 0 15.4 3l-.2.500a18 18 0 0 0-6.4 0L8.6 3a19.7 19.7 0 0 0-4.9 1.400C.6 9 0 13.5.3 18a20 20 0 0 0 6 3l.7-1.100a13 13 0 0 1-2-1l.5-.4a14.3 14.3 0 0 0 12.2 0l.5.4a13 13 0 0 1-2 1l.7 1.100a20 20 0 0 0 6-3c.4-5.2-.7-9.7-3.6-13.600zM8.5 15.300c-1.2 0-2.1-1.1-2.1-2.400s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.400c0 1.3-.9 2.4-2.1 2.400zm7 0c-1.2 0-2.1-1.1-2.1-2.400s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.400c0 1.3-.9 2.4-2.1 2.400z"/></svg>'};
var ASK=CFG.whatsapp||SOC.instagram||SOC.telegram||SOC.x||'index.html#contact';
function out(u){return /^https?:/.test(u)?' target="_blank" rel="noopener"':''}

/* ---- the logo, drawn line by line. grow(el)(lines, leaves) sets how much of it is drawn, 0 to 1 ---- */
var MARK='<svg viewBox="40 30 400 400" preserveAspectRatio="xMidYMid meet"><g class="all" transform="translate(240,230)"><g transform="rotate(-18) scale(1.25)" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path class="dr" pathLength="1" d="M-74 -36C-34 -14 -14 -8 0 -8C14 -8 34 -14 74 -36L74 36C34 14 14 8 0 8C-14 8 -34 14 -74 36Z"/><ellipse class="dr" pathLength="1" cx="-74" cy="0" rx="12" ry="36"/><ellipse class="dr" pathLength="1" cx="74" cy="0" rx="12" ry="36"/><ellipse class="dr" pathLength="1" cx="-74" cy="0" rx="5" ry="13" stroke-width="2"/><ellipse class="dr" pathLength="1" cx="74" cy="0" rx="5" ry="13" stroke-width="2"/><path class="dr" pathLength="1" stroke-width="2" d="M-66 -28L-12 4M-66 28L-12 -4M66 -28L12 4M66 28L12 -4"/><rect x="-11" y="-15" width="22" height="30" rx="5"/><path class="dr cord" pathLength="1" d="M4.9 -15C-8 -58 40 -74 70 -58"/><circle cx="63.82" cy="-61.29" r="3.8" fill="currentColor"/><circle cx="73.09" cy="-56.35" r="7.4" fill="currentColor"/><path class="dr" pathLength="1" d="M-4.9 15C8 58 -40 74 -70 58"/><circle cx="-63.82" cy="61.29" r="3.8" fill="currentColor"/><circle cx="-73.09" cy="56.35" r="7.4" fill="currentColor"/><circle class="bead" r="6" fill="currentColor" stroke="none"/></g><g transform="translate(0,20) scale(1.3)"><g class="lf" data-a="-64" transform="rotate(-64) scale(.8)"><path d="M0 0C28 -22 38 -64 0 -112C-38 -64 -28 -22 0 0Z"/></g><g class="lf" data-a="64" transform="rotate(64) scale(.8)"><path d="M0 0C28 -22 38 -64 0 -112C-38 -64 -28 -22 0 0Z"/></g><g class="lf" data-a="0" transform="scale(1)"><path d="M0 0C28 -22 38 -64 0 -112C-38 -64 -28 -22 0 0Z"/></g></g></g></svg>';
function grow(el){var dr=all('.dr',el),lf=all('.lf',el),cord=el.querySelector('.cord'),bead=el.querySelector('.bead'),L=cord.getTotalLength();
  return function(d,o,far){dr.forEach(function(e){e.style.strokeDashoffset=1-d});var pt=cord.getPointAtLength(L*(far==null?d:far));bead.setAttribute('cx',pt.x);bead.setAttribute('cy',pt.y);bead.style.opacity=cl(d*8);
    lf.forEach(function(g,i){var a=+g.getAttribute('data-a');g.setAttribute('transform',i<2?'rotate('+a*(.1+.9*o)+') scale('+.8*(.4+.6*o)+')':'scale('+(.3+.7*o)+')')})}}

/* ---- line drawings, 200 by 200, that draw themselves when you reach them ---- */
function leaf(x,y,r,s,rib){var a=r*Math.PI/180,c=Math.cos(a)*s,n=Math.sin(a)*s,q=function(u,v){return (x+u*c-v*n).toFixed(1)+' '+(y+u*n+v*c).toFixed(1)};
  return 'M'+q(0,0)+'C'+q(28,-22)+' '+q(38,-64)+' '+q(0,-112)+'C'+q(-38,-64)+' '+q(-28,-22)+' '+q(0,0)+'Z'+(rib===0?'':'M'+q(0,0)+'L'+q(0,-78))}
function art(l,h){var k=0;return '<svg class="art dw" viewBox="0 0 200 '+(h||200)+'" aria-hidden="true">'+l.map(function(q){return q[0]==='o'?'<circle class="f" cx="'+q[1]+'" cy="'+q[2]+'" r="'+(q[3]||6)+'"/>':q[0]==='t'?'<path class="t" stroke="none" d="'+q[1]+'"/>':'<path class="dr" pathLength="1" style="--k:'+k++ +'" d="'+q+'"/>'}).join('')+'</svg>'}
function cd(x,a,b,t,w){var h=9;return [['t','M'+(x-h)+' '+a+'H'+(x+h)+'V'+b+'H'+(x-h)+'Z'],'M'+(x-h)+' '+a+'H'+(x+h)+'V'+b+'H'+(x-h)+'ZM'+x+' '+a+'V'+t+'M'+x+' '+b+'V'+w]}
function cds(l){return [].concat.apply([],l.map(function(q){return cd.apply(null,q)}))}
var ART={
 notes:function(){return art([['t',leaf(66,128,0,.5,0)],'M100 60C82 46 56 44 28 50V150C56 144 82 146 100 160C118 146 144 144 172 150V50C144 44 118 46 100 60ZM100 60V160',leaf(66,128,0,.5),'M118 86C130 80 142 78 154 79M118 106C130 100 142 98 154 99M118 126C128 121 136 119 144 119'])},
 drum:function(){return art([['t','M56 42C80 84 90 92 90 100H110C110 92 120 84 144 42Z'],'M56 42C80 84 90 92 90 100C90 108 80 116 56 158M144 42C120 84 110 92 110 100C110 108 120 116 144 158','M56 42A44 13 0 1 0 144 42A44 13 0 1 0 56 42Z','M56 158A44 13 0 0 0 144 158A44 13 0 0 0 56 158Z','M110 100C138 82 168 94 167 122',['o',167,128,7],'M36 78C26 92 26 108 36 122M20 70C6 90 6 110 20 130'])},
 candles:function(){return art(cds([[34,118,146,104,160],[66,98,132,84,146],[98,108,126,96,140],[130,66,112,50,126],[162,40,82,26,96]]).concat(['M18 172H182']))},
 book:function(){return art([['t','M54 34H76V166H54Z'],'M54 34H148A9 9 0 0 1 157 43V157A9 9 0 0 1 148 166H54ZM76 34V166','M46 54H62M46 78H62M46 102H62M46 126H62M46 150H62','M92 128L108 106L122 116L142 78','M128 166V186',['o',128,190,5],['o',142,78,5]])},
 ask:function(){return art([['t','M34 44H128A14 14 0 0 1 142 58V102A14 14 0 0 1 128 116H80L54 140V116H34A14 14 0 0 1 20 102V58A14 14 0 0 1 34 44Z'],'M34 44H128A14 14 0 0 1 142 58V102A14 14 0 0 1 128 116H80L54 140V116H34A14 14 0 0 1 20 102V58A14 14 0 0 1 34 44Z','M68 70C68 54 95 54 95 70C95 81 82 80 82 91',['o',82,102,3.4],'M156 82H168A12 12 0 0 1 180 94V136A12 12 0 0 1 168 148H156V168L134 148H106'])},
 review:function(){return art(cds([[88,82,116,70,126],[116,66,104,56,114]]).concat(['M148 92A46 46 0 1 1 56 92A46 46 0 1 1 148 92Z','M135 125L172 166',['o',172,166,6],'M24 172H112']))},
 practice:function(){return art([['t','M58 118L136 40L160 64L82 142Z'],'M46 154L58 118L136 40L160 64L82 142ZM58 118L82 142M122 54L146 78','M94 170C112 152 126 186 146 168S172 158 182 164',['o',182,164,6]])},
 sprout:function(){return art([['t',leaf(100,84,4,.56,0)],'M50 174H150M100 174C98 146 104 120 100 84',leaf(100,84,4,.56),leaf(100,132,-62,.52),leaf(101,112,60,.46)])},
 small:function(){return art(cds([[40,96,122,84,136],[82,96,122,84,136],[140,40,146,24,160]]).concat(['M18 172H182']))},
 patience:function(){return art([['t','M82 84C88 92 96 94 96 100H104C104 94 112 92 118 84Z'],['t','M70 162C72 146 90 138 100 138S128 146 130 162Z'],'M54 34H146M54 166H146','M66 34C66 78 96 86 96 100C96 114 66 122 66 166M134 34C134 78 104 86 104 100C104 114 134 122 134 166',['o',100,114,3],['o',100,126,3]])},
 known:function(){return art(cds([[60,74,116,56,130],[100,58,98,42,112],[140,70,108,52,128]]).concat(['M22 150H178',['o',22,150,6],['o',178,150,6]]))},
 steps:function(){return art([['t',leaf(154,78,16,.44,0)],'M24 168H56V140H88V112H120V84H176',leaf(154,84,16,.48),leaf(150,84,-52,.32)])},
 ledger:function(){return art(['M18 150C44 156 48 112 74 120S108 138 122 96S154 62 182 40',['o',18,150],['o',58,124,7],['o',92,124,6],['o',122,96,8],['o',150,64,6],['o',182,40,9],'M18 176H182'])},
 scale:function(){return art([['t','M18 116C24 136 56 136 62 116Z'],['t','M138 116C144 136 176 136 182 116Z'],'M100 36V166M68 166H132','M40 62C72 50 128 50 160 62',['o',100,34,7],'M40 62L20 116H60ZM160 62L140 116H180Z','M18 116C24 136 56 136 62 116M138 116C144 136 176 136 182 116'])},
 check:function(){return art([['t',leaf(100,160,0,.96,0)],leaf(100,160,-62,.82),leaf(100,160,62,.82),leaf(100,160,0,.96,0),'M88 104L97 114L114 90'])},
 grove:function(){return art([['t',leaf(100,126,0,.92,0)],'M20 172H180','M100 172V126M52 172V138M148 172V138',leaf(100,126,0,.92),leaf(52,138,-6,.62),leaf(148,138,6,.62)])},
 plan1:function(){return art([['t',leaf(100,112,0,.78,0)],'M100 154V112',leaf(100,112,0,.78)],160)},
 plan2:function(){return art([['t',leaf(100,122,-34,.76,0)],'M100 154V122',leaf(100,122,-34,.76),leaf(100,122,34,.76)],160)},
 plan3:function(){return art([['t',leaf(100,124,0,.9,0)],'M100 154V124',leaf(100,124,-62,.72),leaf(100,124,62,.72),leaf(100,124,0,.9)],160)}
};

/* ---- header, menu, footer ---- */
function logos(){all('[data-logo]').forEach(function(i){i.src=light()?'logo-mark.svg':'logo-mark-dark.svg'})}
(function(){
  var hd=$('hd'),ft=$('ft'),page=D.body.getAttribute('data-page')||'',mem=D.body.hasAttribute('data-members');
  var nav=mem?[['members.html',"Members' area",'members'],['journal.html','Journal','journal'],['checklist.html','Checklist','checklist'],['members.html#livestreams','Live sessions',''],['index.html','Main site','']]
    :[['index.html#method','Method',''],['lessons.html','Lessons','lessons'],['index.html#mentorship','Mentorship','']].concat((CFG.results||[]).length||EX?[['performance.html'+(EX?'?example':''),'Results','performance']]:[],[['about.html','About','about']]);
  if(mem&&PV)nav.forEach(function(n){if(n[0]!=='index.html')n[0]=n[0].replace('.html','.html?preview')});
  var links=nav.map(function(n){return '<a href="'+n[0]+'"'+(n[2]&&n[2]===page?' aria-current="page"':'')+'>'+n[1]+'</a>'}).join('');
  var cta=mem?'<span class="wh" id="whoami"></span>':'<a class="b p" href="members.html" data-m>Member login</a>',N=CFG.notice||{},hide=false;try{hide=sessionStorage.getItem('sj-n')==='1'}catch(e){}
  var free=SOC.discord||SOC.youtube||ASK;
  if(hd)hd.outerHTML='<header class="hd"><a class="lg" href="'+(mem?'members.html':'index.html')+'" aria-label="SJ Trades, home"><img src="logo-mark-dark.svg" alt="" data-logo width="42" height="42"><span>SJ Trades</span></a><nav aria-label="Main">'+links+'</nav><button class="ic" id="look" aria-label="Switch between dark and light look"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/></svg></button>'+cta+'<button class="ic bg" id="mb" aria-expanded="false" aria-controls="mm" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9h16M4 15h16"/></svg></button><u aria-hidden="true"></u></header><nav class="mm" id="mm" aria-label="Menu">'+links+'<button class="lk" id="look2">Switch between dark and light</button>'+(mem?'':'<a class="b p" href="index.html#plans">See the plans</a><a class="b" href="'+esc(free)+'"'+out(free)+'>'+(SOC.discord?'Join the free community':'Free lessons on YouTube')+'</a>')+'</nav>'
    +(N.text&&!hide&&!mem?'<div class="nt" id="nt"><span><b>'+esc(N.bold)+'</b> '+esc(N.text)+'</span><button aria-label="Close this notice" id="nx">×</button></div>':'');
  if($('nx'))$('nx').onclick=function(){$('nt').remove();try{sessionStorage.setItem('sj-n','1')}catch(e){}};
  var mb=$('mb'),mm=$('mm');function menu(o){mm.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');R.style.overflow=o?'hidden':''}
  if(mb){mb.onclick=function(){menu(!mm.classList.contains('open'))};mm.onclick=function(e){if(e.target.closest('a'))menu(false)};addEventListener('keydown',function(e){if(e.key==='Escape'&&mm.classList.contains('open')){menu(false);mb.focus()}});matchMedia('(min-width:1021px)').addEventListener('change',function(){menu(false)});
    $('look2').onclick=$('look').onclick=function(){var t=light()?'dark':'light';R.setAttribute('data-look',t);try{localStorage.setItem('sj-look',t)}catch(e){}logos();dispatchEvent(new Event('sj-look'))}}
  var social=['instagram','youtube','x','telegram','discord'].filter(function(k){return SOC[k]}),nm={instagram:'Instagram',youtube:'YouTube',x:'X',telegram:'Telegram',discord:'Discord'};
  if(ft)ft.outerHTML='<footer><div class="w"><div class="ft"><div><a class="lg" href="index.html"><img src="logo-mark-dark.svg" alt="" data-logo width="42" height="42">SJ Trades</a><p class="fine-print" style="border:0;margin:0;padding:10px 0 0">Trading mentorship by Sreejith.</p></div><div><h4>Learn</h4><a href="lessons.html">Lessons</a><a href="index.html#method">Method</a><a href="index.html#sizing">Position size</a></div><div><h4>Join</h4><a href="index.html#plans">Plans</a><a href="members.html">Member login</a><a href="about.html">About</a></div><div><h4>Follow</h4>'+social.map(function(k){return '<a href="'+esc(SOC[k])+'" target="_blank" rel="noopener">'+nm[k]+'</a>'}).join('')+'</div></div><p class="fine-print">Education only, not investment advice. Trading carries a risk of loss, and past results don\'t promise future ones. Example charts use made-up prices. Lessons draw on ideas from ICT, MMXM and GXTrades. Site version '+esc(CFG.version)+'.</p></div></footer>';
  setTimeout(logos,0);
  all('[data-ask]').forEach(function(a){a.href=ASK;if(out(ASK)){a.target='_blank';a.rel='noopener'}});
  all('[data-art]').forEach(function(e){e.innerHTML=ART[e.getAttribute('data-art')]()});
  all('[data-mark]').forEach(function(e){e.innerHTML=MARK});
})();

/* ---- one clock and one mouse for everything ---- */
var F=[],last=0,M={x:innerWidth*.72,y:innerHeight*.4,on:false};
function tick(fn){if(!RM)F.push(fn)}
function run(t){var dt=Math.min(50,last?t-last:16);last=t;for(var i=0;i<F.length;i++)F[i](t,dt);requestAnimationFrame(run)}
if(!RM)requestAnimationFrame(run);

/* the bead that slides along the header as you read */
(function(){var h=D.querySelector('.hd');if(!h)return;var p=-1;function goal(){var m=R.scrollHeight-innerHeight;return m>0?cl(scrollY/m):0}
  function st(){h.classList.toggle('stuck',scrollY>24);if(RM)h.style.setProperty('--p',goal())}addEventListener('scroll',st,{passive:true});st();
  tick(function(t,dt){var g=goal(),q=p<0?g:damp(p,g,12,dt);if(Math.abs(q-g)<.00005)q=g;if(q!==p){p=q;h.style.setProperty('--p',p.toFixed(5))}})})();

/* ---- the cursor is a small leaf. It turns gently, and opens into three over anything you can press ---- */
var host=function(){};
(function(){if(!FINE||RM)return;var c=D.createElement('canvas'),x=c.getContext('2d'),W,H,d,open=0,want=0,hid=false,ang=-.7,al=0,px=0,py=0,box=null,LF=new Path2D('M0 0C28 22 38 64 0 112C-38 64 -28 22 0 0Z');
  c.id='cu';c.setAttribute('aria-hidden','true');D.body.appendChild(c);host=function(el){(el||D.body).appendChild(c)};
  function size(){d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d}size();addEventListener('resize',size);
  function over(e){var q=e&&e.closest;want=q&&e.closest('a,button,summary,label.up2')?1:0;hid=!!(q&&e.closest('input,textarea,select,iframe')&&!e.closest('.up2'))}
  addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;M.x=e.clientX;M.y=e.clientY;if(!M.on){M.on=true;R.classList.add('fine')}over(e.target)},{passive:true});
  R.addEventListener('mouseleave',function(){M.on=false});addEventListener('scroll',function(){if(M.on)over(D.elementFromPoint(M.x,M.y))},{passive:true});
  tick(function(t,dt){al=damp(al,M.on&&!hid?1:0,16,dt);if(box){x.setTransform(d,0,0,d,0,0);x.clearRect(box[0],box[1],box[2],box[3]);box=null}if(al<.02){px=M.x;py=M.y;return}
    var vx=(M.x-px)/dt*16;px=M.x;py=M.y;ang=damp(ang,-.7+Math.max(-.22,Math.min(.22,vx*.01)),4,dt);open=damp(open,want,7,dt);
    /* the leaf's tip is the exact point you click */
    var s=.25,ln=112*s,sx=M.x-Math.sin(ang)*ln,sy=M.y+Math.cos(ang)*ln,L=light(),A=L?'#5e2f6e':'#ecd0fa';x.setTransform(d,0,0,d,0,0);
    function lf(r,z,o){x.save();x.translate(sx,sy);x.rotate(ang+Math.PI+r);x.scale(s*z,s*z);x.globalAlpha=al*o;x.fillStyle=A;x.fill(LF);x.globalAlpha=al;x.strokeStyle=L?'#f5efe6':'#170c1e';x.lineWidth=1/s;x.stroke(LF);x.restore()}
    if(open>.03){lf(-1.05*open,.8*open,.8);lf(1.05*open,.8*open,.8)}lf(0,1,1);x.globalAlpha=1;box=[sx-46,sy-46,92,92]});
  D.addEventListener('pointermove',function(e){var b=e.target.closest&&e.target.closest('.b[data-m]'),r;if(!b)return;r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left)/r.width-.5)*12+'px,'+((e.clientY-r.top)/r.height-.5)*9+'px)';if(!b._m){b._m=1;b.addEventListener('pointerleave',function(){b.style.transform=''})}},{passive:true});
})();

/* ---- headings rise word by word, lines draw across, drawings draw themselves ---- */
function split(h){if(h._s)return;h._s=1;var i=0;h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
  (function go(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===1){go(c);return}if(c.nodeType!==3)return;var f=D.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.appendChild(D.createTextNode(' '));return}var o=D.createElement('span'),q=D.createElement('span');o.className='wd';o.setAttribute('aria-hidden','true');q.textContent=t;q.style.setProperty('--i',i++);o.appendChild(q);f.appendChild(o)});n.replaceChild(f,c)})})(h)}
var io=!RM&&'IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add(e.target.classList.contains('uvl')?'on':'in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(root){root=root||D;if(!RM)all('h2.wr',root).forEach(split);all('.rv,.dw,.wr,.uvl',root).forEach(function(e){if(e.classList.contains('in'))return;if(io)io.observe(e);else e.classList.add('in','on')})}
all('main .s').forEach(function(s){var l=D.createElement('i');l.className='uvl';l.setAttribute('aria-hidden','true');s.insertBefore(l,s.firstChild)});

/* ---- the page fades out softly on the way to the members' area ---- */
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-m][href="members.html"]');if(!a||RM||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();D.body.classList.add('leaving');setTimeout(function(){location.href=a.href},260)});
addEventListener('pageshow',function(){D.body.classList.remove('leaving')});

return{$:$,all:all,cfg:CFG,soc:SOC,icon:ICON,esc:esc,ask:ASK,out:out,example:EX,preview:PV,reduce:RM,fine:FINE,mouse:M,tick:tick,clamp:cl,ease:ez,damp:damp,light:light,reveal:reveal,art:ART,leaf:leaf,mark:MARK,grow:grow,host:function(el){host(el)}};
})();
