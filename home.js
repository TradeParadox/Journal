/* SJ Trades: the home page. The opening screen is your original one. */
(function(){
var $=SJ.$,C=SJ.cfg,S=SJ.soc,esc=SJ.esc,RM=SJ.reduce,cl=SJ.clamp,ez=SJ.ease,H=document.documentElement;

/* ---- the logo draws itself, then the screen lifts ---- */
(function(){var el=$('intro');if(!H.classList.contains('pre')){el.classList.add('gone');return}
  var g=SJ.grow(el),all=el.querySelector('.all'),T0=null,done=false;
  function leave(){if(done)return;done=true;el.classList.add('go');setTimeout(function(){H.classList.remove('pre')},350);setTimeout(function(){el.classList.add('gone')},1250)}
  el.addEventListener('click',leave);addEventListener('keydown',leave,{once:true});
  requestAnimationFrame(function f(t){if(done)return;if(T0===null){T0=t;el.classList.add('show')}var s=(t-T0)/1000;g(ez(cl(s/1.7)),ez(cl((s-.15)/1.3)),ez(cl((s-.3)/1.6)));all.setAttribute('transform','translate(240,230) rotate('+(-26+16*ez(cl(s/2.2)))+')');if(s>2.6)leave();else requestAnimationFrame(f)})})();

/* ---- headline: letters rise, and one word scrambles into the next ---- */
if(!RM){var n=0;SJ.all('.hero h1 .l>span:not(.gw)').forEach(function(l){var t=l.textContent;l.innerHTML=t.split('').map(function(c){return '<span class="ch" style="--i:'+n++ +'">'+(c===' '?'&nbsp;':c)+'</span>'}).join('')})}
(function(){var w=$('word'),L=['method.','discipline.','process.','patience.','plan.'],k=0,CH='!<>-_/[]{}=+*^?#0123456789';if(RM)return;
  function scr(to){var f=0,from=w.textContent,m=Math.max(from.length,to.length),q=[],i;for(i=0;i<m;i++)q.push({to:to[i]||'',s:Math.floor(Math.random()*10),e:Math.floor(Math.random()*10)+12,fr:from[i]||''});
    (function step(){var o='',d=0;q.forEach(function(c){if(f>=c.e){d++;o+=c.to}else if(f>=c.s)o+=CH[Math.floor(Math.random()*CH.length)];else o+=c.fr});w.textContent=o;f++;if(d<q.length)requestAnimationFrame(step)})()}
  setInterval(function(){if(document.hidden||scrollY>innerHeight||H.classList.contains('pre'))return;k=(k+1)%L.length;scr(L[k])},3200)})();
$('sico').insertAdjacentHTML('beforeend',['x','instagram','youtube','telegram','discord'].filter(function(k){return S[k]}).map(function(k){return '<a href="'+esc(S[k])+'" target="_blank" rel="noopener" aria-label="'+{x:'X',instagram:'Instagram',youtube:'YouTube',telegram:'Telegram',discord:'Discord'}[k]+'">'+SJ.icon[k]+'</a>'}).join(''));

/* ---- stars, a light that follows the mouse, and the opening sinking away as you scroll ---- */
(function(){var h=document.querySelector('.hero'),hc=h.querySelector('.hc'),c=$('dust'),x=c.getContext('2d'),W=0,Q=0,P=[],mx=72,my=28,s=-1;if(RM)return;
  function size(){var d=Math.min(devicePixelRatio||1,2);W=c.offsetWidth;Q=c.offsetHeight;c.width=W*d;c.height=Q*d;x.setTransform(d,0,0,d,0,0)}size();addEventListener('resize',size);
  for(var i=0;i<64;i++)P.push({x:Math.random(),y:Math.random(),r:Math.random()*1.9+.8,v:Math.random()*.012+.004,p:Math.random()*6.28,st:Math.random()<.22});
  SJ.tick(function(t,dt){if(scrollY>innerHeight*1.2){if(s!==-2){s=-2;hc.style.opacity=0}return}
    if(SJ.mouse.on){var r=h.getBoundingClientRect();mx=SJ.damp(mx,(SJ.mouse.x-r.left)/r.width*100,5,dt);my=SJ.damp(my,(SJ.mouse.y-r.top)/r.height*100,5,dt);h.style.setProperty('--mx',mx.toFixed(2)+'%');h.style.setProperty('--my',my.toFixed(2)+'%')}
    var y=scrollY,z=s<0?y:SJ.damp(s,y,14,dt);if(Math.abs(z-y)<.1)z=y;if(z!==s){s=z;var q=s/innerHeight;hc.style.transform=s?'translate3d(0,'+(s*.22).toFixed(1)+'px,0) scale('+(1-q*.06).toFixed(4)+')':'';hc.style.opacity=(1-cl((q-.15)/.65)).toFixed(3);c.style.transform='translate3d(0,'+(s*.4).toFixed(1)+'px,0)'}
    x.clearRect(0,0,W,Q);var L=SJ.light(),col=L?'94,47,110':'195,162,208',k=L?1.3:1;
    P.forEach(function(p){p.y-=p.v*dt/1000;if(p.y<-.02){p.y=1.02;p.x=Math.random()}var a=(.35+.65*Math.abs(Math.sin(t/1400+p.p)))*(L?.6:.8),px=p.x*W+Math.sin(t/2200+p.p)*14,py=p.y*Q,r=p.r*k;x.fillStyle='rgba('+col+','+a+')';x.beginPath();x.arc(px,py,r,0,6.3);x.fill();
      if(p.st){var l=r*5+Math.sin(t/600+p.p)*3;x.strokeStyle='rgba('+col+','+a*.8+')';x.lineWidth=1;x.beginPath();x.moveTo(px-l,py);x.lineTo(px+l,py);x.moveTo(px,py-l);x.lineTo(px,py+l);x.stroke()}})})})();

/* ---- your original centre logo: it stands behind the page, draws itself over the first part of the scroll, and turns slowly to the end ---- */
var lm=$('lm');
(function(){var dr=SJ.all('.dr',lm),lf=SJ.all('.lf',lm),bead=lm.querySelector('.bead'),cord=lm.querySelector('.cord'),L=cord.getTotalLength(),cur=0,tgt=0,run=false,ld=-1,lo=-1;
  function prog(){var m=H.scrollHeight-innerHeight;return m>0?cl(scrollY/m):0}
  function render(p){var d=RM?1:ez(cl((p-.01)/.26)),o=RM?1:.82+.18*ez(cl(p/.18));
    if(Math.abs(d-ld)>.0005){ld=d;dr.forEach(function(e){e.style.strokeDashoffset=1-d});var pt=cord.getPointAtLength(L*d);bead.setAttribute('cx',pt.x);bead.setAttribute('cy',pt.y);bead.style.opacity=RM?1:cl(d*8)}
    if(Math.abs(o-lo)>.0005){lo=o;lf.forEach(function(g,j){var a=+g.getAttribute('data-a');g.setAttribute('transform',j<2?'rotate('+a*(.3+.7*o)+') scale('+.8*(.7+.3*o)+')':'scale('+(.78+.22*o)+')')})}
    if(!RM)lm.style.transform='translate3d(-50%,calc(-50% + '+((.5-p)*80).toFixed(1)+'px),0) rotate('+(-8+p*32).toFixed(2)+'deg)'}
  function loop(){cur+=(tgt-cur)*.14;if(Math.abs(tgt-cur)<.0004){cur=tgt;run=false}render(cur);if(run)requestAnimationFrame(loop)}
  function go(){tgt=prog();if(RM){cur=tgt;render(cur);return}if(!run){run=true;requestAnimationFrame(loop)}}
  addEventListener('scroll',go,{passive:true});addEventListener('resize',go);tgt=cur=prog();render(cur)})();

/* ---- sections unveil from the top, their parts rise one after another, and the logo gives a small pulse ---- */
(function(){if(RM)return;var secs=SJ.all('main .s'),tk=false;secs.forEach(function(s){s.classList.add('uv');[].forEach.call(s.querySelector('.w').children,function(c,i){c.style.setProperty('--k',i)})});H.classList.add('uvj');
  function open(s){s.classList.add('uvon');lm.classList.remove('pulse');void lm.offsetWidth;lm.classList.add('pulse');setTimeout(function(){s.classList.remove('uv','uvon')},3600)}
  function chk(){tk=false;var lim=innerHeight*.86;secs=secs.filter(function(s){if(s.getBoundingClientRect().top<lim){open(s);return false}return true})}
  function rq(){if(!tk){tk=true;requestAnimationFrame(chk)}}addEventListener('scroll',rq,{passive:true});addEventListener('resize',rq);setInterval(function(){if(secs.length)chk()},400);chk()})();

/* ---- sayings ribbon: faster when you scroll ---- */
(function(){var el=$('tape'),w=0,pos=0,v=0,y=scrollY,h=['Lose small to win big','Trade less to earn more','Know your risk, not the outcome','Go slow to compound fast','Protect first, profit second','Wait for the setup you wrote down'].map(function(s){return '<span>'+s+'</span>'}).join('');el.innerHTML=h+h+h;
  function m(){w=el.scrollWidth/3}m();addEventListener('resize',m);if(document.fonts)document.fonts.ready.then(m);
  SJ.tick(function(t,dt){var f=dt/16.7;v=SJ.damp(v,Math.min(60,Math.abs(scrollY-y)/f),5,dt);y=scrollY;if(!w)return;pos=(pos+(.6+v*.35)*f)%w;el.style.transform='translate3d('+(-pos).toFixed(2)+'px,0,0)'})})();

/* ---- four ideas: the cards open one after another until you pick one ---- */
(function(){var L=[['Lose small to win big','Most people sit on losers and cut winners early. A fixed stop is planned to cap each loss at 1R, so one 3R winner can cover three losses.','small'],['Trade less to earn more','Every extra trade adds fees and emotion. Waiting for the setup you wrote down beats chasing every move on the screen.','patience'],['Know your risk, not the outcome',"You can't know the next candle. You can decide what you're willing to lose before you enter. Build the whole plan on that number.",'known'],['Go slow to compound fast','Small, repeatable position sizes beat the occasional big bet. The first job is to stay in the game.','steps']],el=$('pan'),cur=0,auto=0,seen=false;
  el.innerHTML=L.map(function(p,i){return '<button aria-expanded="'+(i===0)+'"><span class="tag" aria-hidden="true">'+p[0]+'</span><span class="in2"><b>'+p[0]+'.</b><p>'+p[1]+'</p></span>'+SJ.art[p[2]]().replace(' dw','')+'</button>'}).join('');var bt=[].slice.call(el.children);
  function open(b){bt.forEach(function(x){x.setAttribute('aria-expanded',x===b)});cur=bt.indexOf(b)}
  function stop(){clearInterval(auto);auto=-1;el.classList.add('paused')}
  if(RM)stop();else new IntersectionObserver(function(e){if(auto===-1)return;clearInterval(auto);auto=0;el.classList.toggle('run',e[0].isIntersecting);if(e[0].isIntersecting)auto=setInterval(function(){if(!document.hidden)open(bt[(cur+1)%bt.length])},5200)},{threshold:.35}).observe(el);
  ['pointerenter','focusin','click'].forEach(function(n){el.addEventListener(n,stop)});
  bt.forEach(function(b){b.addEventListener('click',function(){open(b)});b.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:1021px)').matches)open(b)})})})();

/* ---- what members use ---- */
$('fe').innerHTML=[['Lessons','Beginner to advanced, in the order you should learn them.','notes'],['Live sessions','Read real charts together, or watch the recording later.','drum'],['Trade reviews','Your trades, looked at every week: the decision first, then the result.','review'],['Journal','Log a trade, see the mistake you repeat most, and save a report card.','book'],['Checklist','Setup, stop and size. Six questions before you enter.','check'],['Weekly practice','One small task each week, so ideas turn into habits.','practice']].map(function(c){return '<a href="members.html" data-m>'+SJ.art[c[2]]()+'<h3>'+c[0]+'</h3><p>'+c[1]+'</p></a>'}).join('');

/* ---- plans ---- */
(function(){var L=C.plans||[],k='monthly',both=L.some(function(p){return p.price&&p.price.monthly&&p.price.quarterly});
  function draw(){$('pl').innerHTML=L.map(function(p,i){var m=p.price&&(p.price[k]||p.price.monthly);return '<article class="'+(p.main?'main ':'')+'">'+SJ.art['plan'+Math.min(3,i+1)]()+'<h3>'+esc(p.name)+'</h3><p class="f">'+esc(p.who)+'</p><p class="pr">'+(m?esc(m)+' <small>/ '+(k==='quarterly'&&p.price.quarterly?'3 months':'month')+'</small>':'Message for fees')+'</p><a class="b '+(p.main?'p':'')+'" href="'+esc(SJ.ask)+'"'+SJ.out(SJ.ask)+' aria-label="Ask about '+esc(p.name)+'">Ask about this</a><ul>'+p.items.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul></article>'}).join('');SJ.reveal($('pl'))}
  if(both){$('sg').hidden=false;$('sg').onclick=function(e){var b=e.target.closest('button');if(!b)return;k=b.dataset.k;[].forEach.call(this.children,function(c){c.setAttribute('aria-pressed',c===b)});draw()}}draw()})();

/* ---- three trades that play by themselves, then start again ---- */
(function(){var cv=$('chart'),x=cv.getContext('2d'),W=0,H=0,N=50,A=[],i,j,prev=100,wp=[[0,100],[7,102.5],[10,104],[14,101.4],[17,102.6],[20,104.4],[24,101.9],[27,103.2],[30,104.2],[35,106.6],[40,109.4],[46,112.2],[49,111.2]];
  function lerp(i){for(j=0;j<wp.length-1;j++)if(i<=wp[j+1][0]){var a=wp[j],b=wp[j+1];return a[1]+(b[1]-a[1])*(i-a[0])/(b[0]-a[0])}}
  function nz(i,s){return Math.sin(i*12.9898+s*78.233)*43758.5453%1}
  for(i=0;i<N;i++){var c=lerp(i)+nz(i,1)*.95,o=prev;A.push({o:o,c:c,h:Math.max(o,c)+Math.abs(nz(i,2))*.9+.2,l:Math.min(o,c)-Math.abs(nz(i,3))*.9-.2});prev=c}
  var T=[{e:10,x:14,p:104,s:101.5},{e:20,x:24,p:104.4,s:101.9},{e:30,x:46,p:104.2,s:101.7,w:1}];
  function floor(a,b,v){for(var q=a;q<=b;q++){A[q].o=Math.max(A[q].o,v+.15);A[q].c=Math.max(A[q].c,v+.15);A[q].l=Math.max(A[q].l,v);if(A[q+1])A[q+1].o=A[q].c}}
  floor(11,13,101.9);floor(21,23,102.3);floor(31,45,102.3);A[14].l=Math.min(A[14].l,101.2);A[24].l=Math.min(A[24].l,101.6);A[46].h=Math.max(A[46].h,112.2);
  for(var q=31;q<=45;q++){A[q].c=Math.min(A[q].c,111.2);A[q+1].o=A[q].c;A[q].o=Math.min(A[q].o,111.2);A[q].h=Math.min(A[q].h,111.45)}
  A.forEach(function(k){k.h=Math.max(k.h,k.o,k.c);k.l=Math.min(k.l,k.o,k.c)});
  var MN=98.4,MX=113.6,shown=0,f='"Hanken Grotesk",Arial,sans-serif';
  function X(i){return (i+.5)*W/N}function Y(v){return 12+(1-(v-MN)/(MX-MN))*(H-30)}
  function size(){var d=Math.min(devicePixelRatio||1,2);W=cv.offsetWidth;H=cv.offsetHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);draw(shown)}
  function draw(n){if(!W)return;x.clearRect(0,0,W,H);var L=SJ.light(),TX=L?'#1d0d27':'#f5efe6',BU=L?'#b478d0':'#d9a8ee',BE=L?'#4f2a63':'#6a3a80',WK=L?'#8a5aa3':'#b58bcb',v=Math.floor(n),fr=n-v,cw=W/N*.66,sm=W<620;
    function hl(a,b,y,c){x.strokeStyle=c;x.lineWidth=2;x.setLineDash([8,6]);x.beginPath();x.moveTo(a,y);x.lineTo(b,y);x.stroke();x.setLineDash([])}
    function tx(t,a,b,c,z,al,bl){x.font=z+' '+f;x.fillStyle=c;x.textAlign=al;x.textBaseline=bl||'top';x.fillText(t,a,b)}
    T.forEach(function(t){if(v<t.e)return;var a=X(t.e)-cw/2,b=X(Math.min(n,t.x))+cw/2;x.fillStyle=L?'rgba(123,71,148,.12)':'rgba(195,162,208,.16)';x.fillRect(a,Y(t.p),b-a,Y(t.s)-Y(t.p));if(t.w)hl(a,b,Y(t.p+3*(t.p-t.s)),BU);hl(a,b,Y(t.p),TX);hl(a,b,Y(t.s),TX);if(!sm||t.w)tx('Stop',a,Y(t.s)+8,TX,'600 '+(sm?13:15)+'px','left')});
    for(var i=0;i<=v+1&&i<N;i++){var k=A[i],e=i>v?fr*fr*(3-2*fr):1;if(e<.02)break;var cc=k.o+(k.c-k.o)*e,t=Math.max(k.o,cc),l=Math.min(k.o,cc),hi=t+(k.h-Math.max(k.o,k.c))*e,lo=l-(Math.min(k.o,k.c)-k.l)*e,ww=sm?1:2;x.fillStyle=WK;x.fillRect(X(i)-ww/2,Y(hi),ww,Y(lo)-Y(hi));x.fillStyle=k.c>=k.o?BU:BE;x.fillRect(X(i)-cw/2,Y(t),cw,Math.max(2,Y(l)-Y(t)))}
    T.forEach(function(t){if(n<t.x)return;var z='700 '+(t.w?(sm?26:44):(sm?19:28))+'px';if(t.w)tx('+3R',X(t.x)-cw*1.6,Y(112.4),L?'#7b4794':BU,z,'right','middle');else{var m=t.s;for(var g=t.x-2;g<=t.x+(sm?5:3);g++)m=Math.min(m,A[g].l);tx('−1R',X(t.x)+cw,Y(m)+10,TX,z,'center')}});
    [['r1',14,'on','Trade 1',': −1R'],['r2',24,'on','Trade 2',': −1R'],['r3',46,'win','Trade 3',': +3R'],['rn',46,'net','Net',': +1R']].forEach(function(r){var e=$(r[0]),o=n>=r[1];e.className=o?r[2]:'';e.textContent=o?r[3]+r[4]:r[0]==='rn'?'Net result':r[3]})}
  var start=0,hold=0,raf=0,vis=false;
  function frame(now){raf=0;if(!vis||document.hidden)return;if(!start)start=now;var n=Math.min(N-1,(now-start)/1000*8.5);if(n>=N-1){hold=hold||now;if(now-hold>4200){start=0;hold=0;n=0}}if(n!==shown){shown=n;draw(n)}raf=requestAnimationFrame(frame)}
  function wake(){if(vis&&!raf&&!RM){start=0;hold=0;raf=requestAnimationFrame(frame)}}
  if(RM)shown=N-1;size();addEventListener('resize',size);addEventListener('sj-look',function(){draw(shown)});if(document.fonts)document.fonts.ready.then(function(){draw(shown)});
  if(!RM){new IntersectionObserver(function(e){vis=e[0].isIntersecting;wake()},{threshold:.25}).observe(cv);document.addEventListener('visibilitychange',wake)}})();

/* ---- position size ---- */
(function(){function inr(v){return '₹'+Math.round(v).toLocaleString('en-IN')}function n(i){return Math.max(0,parseFloat($(i).value)||0)}
  function calc(){var c=n('cap'),r=n('rk'),e=n('en'),s=n('sl'),per=Math.abs(e-s),q=per>0?Math.floor(c*r/100/per+1e-9):0,up=e>=s;$('oq').textContent=q.toLocaleString('en-IN');$('or').textContent=inr(q*per);$('ov').textContent=inr(q*e);$('op').textContent=(c?q*e/c*100:0).toFixed(1)+'%';
    var L=[['Stop',s],['Entry',e]].concat([1,2,3].map(function(k){return[k+'R',up?e+k*per:e-k*per]})),h='';
    if(per>0)L.forEach(function(l,i){var y=up?224-i*50:24+i*50,a=i>1?'var(--lil)':'var(--text)';h+='<text x="0" y="'+(y+6)+'" fill="'+a+'" font-size="19">'+l[0]+'</text><line x1="72" x2="440" y1="'+y+'" y2="'+y+'" stroke="'+a+'" stroke-width="2" stroke-dasharray="8 6"/><text x="560" y="'+(y+6)+'" text-anchor="end" fill="var(--text)" font-size="19">'+(Math.round(l[1]*100)/100).toLocaleString('en-IN')+'</text>'});
    else h='<text x="0" y="130" fill="var(--mut)" font-size="19">Entry and stop must be different prices.</text>';$('lad').innerHTML=h}
  ['cap','rk','en','sl'].forEach(function(i){$(i).addEventListener('input',calc)});calc()})();

/* ---- live prices: real ones only. The list stays hidden if they can't be loaded ---- */
(function(){var A=[],B=[],src=[],names={BTCUSDT:'Bitcoin',ETHUSDT:'Ethereum',SOLUSDT:'Solana',BNBUSDT:'BNB'},from=new Date(Date.now()-8*864e5).toISOString().slice(0,10);
  function get(u){var a=new AbortController(),t=setTimeout(function(){a.abort()},7000);return fetch(u,{signal:a.signal}).then(function(r){clearTimeout(t);if(!r.ok)throw 0;return r.json()})}
  function it(n,p,c,g){return '<div><small>'+n+'</small><b>'+p.toLocaleString('en-IN',{minimumFractionDigits:g,maximumFractionDigits:g})+'</b><em class="'+(c<0?'d':'u')+'">'+(c<0?'▼':'▲')+' '+Math.abs(c).toFixed(2)+'%</em></div>'}
  function crypto(){return get('https://data-api.binance.vision/api/v3/ticker/24hr?type=MINI&symbols='+encodeURIComponent(JSON.stringify(Object.keys(names)))).then(function(a){A=a.map(function(q){var l=+q.lastPrice,o=+q.openPrice;return it(names[q.symbol],l,(l/o-1)*100,l<10?4:2)})})}
  function fx(){return get('https://api.frankfurter.dev/v1/'+from+'..?base=USD&symbols=INR,JPY,EUR,GBP').then(function(j){var d=Object.keys(j.rates).sort(),a=j.rates[d[d.length-2]],b=j.rates[d[d.length-1]];B=[['USD/INR','INR',0,2],['EUR/USD','EUR',1,4],['GBP/USD','GBP',1,4],['USD/JPY','JPY',0,2]].map(function(q){var p=q[2]?1/a[q[1]]:a[q[1]],n=q[2]?1/b[q[1]]:b[q[1]];return it(q[0],n,(n/p-1)*100,q[3])})})}
  function build(){$('mt').innerHTML=A.concat(B).join('')}
  Promise.allSettled([crypto(),fx()]).then(function(r){if(r[0].status==='fulfilled'){src.push('Crypto: Binance, 24-hour change.');setInterval(function(){if(!document.hidden)crypto().then(build).catch(function(){})},60000)}if(r[1].status==='fulfilled')src.push('Currencies: European Central Bank daily rates.');if(!src.length)return;$('src').textContent=src.join(' ');build();$('mkt').hidden=false})})();

/* ---- say hello, and the free community once there is a Discord invite ---- */
(function(){var K=[['discord','Discord','Our free community'],['instagram','Instagram','Daily trade thoughts'],['youtube','YouTube','Lessons and reviews'],['x','X','Short notes'],['telegram','Telegram','Updates and messages']];
  $('so').innerHTML=(C.whatsapp?[['whatsapp','WhatsApp','Message me directly']]:[]).concat(K).filter(function(k){return k[0]==='whatsapp'||S[k[0]]}).map(function(k){return '<a id="c-'+k[0]+'" href="'+esc(k[0]==='whatsapp'?C.whatsapp:S[k[0]])+'" target="_blank" rel="noopener">'+k[1]+'<span>'+k[2]+'</span></a>'}).join('');
  var m=/(?:discord\.gg|discord\.com\/invite)\/([\w-]+)/.exec(S.discord||'');if(!m)return;
  fetch('https://discord.com/api/v10/invites/'+m[1]+'?with_counts=true').then(function(r){return r.ok?r.json():0}).then(function(j){if(j&&j.approximate_member_count)$('c-discord').lastChild.textContent='Free community: '+j.approximate_member_count.toLocaleString('en-IN')+' members, '+j.approximate_presence_count.toLocaleString('en-IN')+' online now'}).catch(function(){})})();

SJ.reveal();
})();
