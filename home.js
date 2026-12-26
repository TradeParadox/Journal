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
/* the Discord button opens your invite from social.js; until there is one it goes to "Say hello" */
(function(){var d=$('dc');d.insertAdjacentHTML('afterbegin',SJ.icon.discord);if(S.discord){d.href=S.discord;d.target='_blank';d.rel='noopener'}})();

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

/* ---- sections unveil from the top, and their parts rise one after another ---- */
(function(){if(RM)return;var secs=SJ.all('main .s'),tk=false;secs.forEach(function(s){s.classList.add('uv');[].forEach.call(s.querySelector('.w').children,function(c,i){c.style.setProperty('--k',i)})});H.classList.add('uvj');
  function open(s){s.classList.add('uvon');setTimeout(function(){s.classList.remove('uv','uvon')},3600)}
  function chk(){tk=false;var lim=innerHeight*.86;secs=secs.filter(function(s){if(s.getBoundingClientRect().top<lim){open(s);return false}return true})}
  function rq(){if(!tk){tk=true;requestAnimationFrame(chk)}}addEventListener('scroll',rq,{passive:true});addEventListener('resize',rq);setInterval(function(){if(secs.length)chk()},400);chk()})();

/* ---- sayings ribbon: faster when you scroll ---- */
(function(){var el=$('tape'),w=0,pos=0,v=0,y=scrollY,h=['Lose small to win big','Trade less to earn more','Know your risk, not the outcome','Go slow to compound fast','Protect first, profit second','Wait for the setup you wrote down'].map(function(s){return '<span>'+s+'</span>'}).join('');el.innerHTML=h+h+h;
  function m(){w=el.scrollWidth/3}m();addEventListener('resize',m);if(document.fonts)document.fonts.ready.then(m);
  SJ.tick(function(t,dt){var f=dt/16.7;v=SJ.damp(v,Math.min(60,Math.abs(scrollY-y)/f),5,dt);y=scrollY;if(!w)return;pos=(pos+(.6+v*.35)*f)%w;el.style.transform='translate3d('+(-pos).toFixed(2)+'px,0,0)'})})();

/* ---- four ideas: the cards open one after another until you pick one ---- */
(function(){var L=[['Lose small to win big','Most people sit on losers and cut winners early. A fixed stop caps every loss at 1R, so one 3R winner covers three losses and you\'re still ahead.','small'],['Trade less to earn more','Every extra trade adds fees and emotion. Waiting for the setup you wrote down beats chasing every move on the screen.','patience'],['Know your risk, not the outcome',"You can't know the next candle. You can always know what you stand to lose before you enter. Build the whole plan on that number.",'known'],['Go slow to compound fast','Small, repeatable position sizes beat the occasional big bet. Stay in the game long enough and compounding does the heavy lifting.','steps']],el=$('pan'),cur=0,auto=0,seen=false;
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
  function draw(){$('pl').innerHTML=L.map(function(p,i){var m=p.price&&(p.price[k]||p.price.monthly);return '<article class="'+(p.main?'main ':'')+'">'+SJ.art['plan'+Math.min(3,i+1)]()+'<h3>'+esc(p.name)+'</h3><p class="f">'+esc(p.who)+'</p>'+(m?'<p class="pr">'+esc(m)+' <small>/ '+(k==='quarterly'&&p.price.quarterly?'3 months':'month')+'</small></p>':'')+'<p class="wt">'+esc(p.what)+'</p><a class="b '+(p.main?'p':'')+'" href="'+esc(SJ.ask)+'"'+SJ.out(SJ.ask)+' aria-label="Ask about '+esc(p.name)+'">Ask about this</a></article>'}).join('');SJ.reveal($('pl'))}
  if(both){$('sg').hidden=false;$('sg').onclick=function(e){var b=e.target.closest('button');if(!b)return;k=b.dataset.k;[].forEach.call(this.children,function(c){c.setAttribute('aria-pressed',c===b)});draw()}}draw()})();

/* ---- live prices: real ones only. The list stays hidden if they can't be loaded ---- */
(function(){var A=[],B=[],src=[],names={BTCUSDT:'Bitcoin',ETHUSDT:'Ethereum',SOLUSDT:'Solana',BNBUSDT:'BNB'},from=new Date(Date.now()-8*864e5).toISOString().slice(0,10);
  function get(u){var a=new AbortController(),t=setTimeout(function(){a.abort()},7000);return fetch(u,{signal:a.signal}).then(function(r){clearTimeout(t);if(!r.ok)throw 0;return r.json()})}
  function it(n,p,c,g){return '<div><small>'+n+'</small><b>'+p.toLocaleString('en-IN',{minimumFractionDigits:g,maximumFractionDigits:g})+'</b><em class="'+(c<0?'d':'u')+'">'+(c<0?'▼':'▲')+' '+Math.abs(c).toFixed(2)+'%</em></div>'}
  function crypto(){return get('https://data-api.binance.vision/api/v3/ticker/24hr?type=MINI&symbols='+encodeURIComponent(JSON.stringify(Object.keys(names)))).then(function(a){A=a.map(function(q){var l=+q.lastPrice,o=+q.openPrice;return it(names[q.symbol],l,(l/o-1)*100,l<10?4:2)})})}
  function fx(){return get('https://api.frankfurter.dev/v1/'+from+'..?base=USD&symbols=INR,JPY,EUR,GBP').then(function(j){var d=Object.keys(j.rates).sort(),a=j.rates[d[d.length-2]],b=j.rates[d[d.length-1]];B=[['USD/INR','INR',0,2],['EUR/USD','EUR',1,4],['GBP/USD','GBP',1,4],['USD/JPY','JPY',0,2]].map(function(q){var p=q[2]?1/a[q[1]]:a[q[1]],n=q[2]?1/b[q[1]]:b[q[1]];return it(q[0],n,(n/p-1)*100,q[3])})})}
  function build(){$('mt').innerHTML=A.concat(B).join('')}
  Promise.allSettled([crypto(),fx()]).then(function(r){if(r[0].status==='fulfilled'){src.push('Crypto: Binance, 24-hour change.');setInterval(function(){if(!document.hidden)crypto().then(build).catch(function(){})},60000)}if(r[1].status==='fulfilled')src.push('Currencies: European Central Bank daily rates.');if(!src.length)return;$('src').textContent=src.join(' ');build();$('mkt').hidden=false})})();

/* ---- the free Discord: real numbers from api/discord.js, checked every two minutes. If there is no answer, only the button shows ---- */
(function(){if(!S.discord)return;$('community').hidden=false;var a=$('dc2');a.href=S.discord;a.insertAdjacentHTML('afterbegin',SJ.icon.discord);
  var now={dm:0,do:0},want=null,seen=RM||!('IntersectionObserver' in window);
  function show(){if(!want||!seen)return;['dm','do'].forEach(function(k){var e=$(k),f=now[k],to=want[k],t0=null;now[k]=to;if(RM||f===to){e.textContent=to.toLocaleString('en-IN');return}requestAnimationFrame(function g(t){if(t0===null)t0=t;var q=cl((t-t0)/1100);e.textContent=Math.round(f+(to-f)*ez(q)).toLocaleString('en-IN');if(q<1)requestAnimationFrame(g)})})}
  function get(){fetch('api/discord').then(function(r){return r.ok?r.json():0}).then(function(j){if(!j||!(j.members>0))return;want={dm:j.members,do:j.online||0};$('dml').textContent=want.dm===1?'Member':'Members';SJ.all('#dx .dn').forEach(function(e){e.hidden=false});show()}).catch(function(){})}
  if(!seen)new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();seen=true;setTimeout(show,350)}},{threshold:.35}).observe($('dx'));
  get();setInterval(function(){if(!document.hidden)get()},120000)})();

/* ---- say hello ---- */
(function(){var K=[['instagram','Instagram','Daily trade thoughts'],['youtube','YouTube','Lessons and reviews'],['x','X','Short notes'],['telegram','Telegram','Updates and messages']];
  $('so').innerHTML=(C.whatsapp?[['whatsapp','WhatsApp','Message me directly']]:[]).concat(K).filter(function(k){return k[0]==='whatsapp'||S[k[0]]}).map(function(k){return '<a id="c-'+k[0]+'" href="'+esc(k[0]==='whatsapp'?C.whatsapp:S[k[0]])+'" target="_blank" rel="noopener">'+k[1]+'<span>'+k[2]+'</span></a>'}).join('');})();

SJ.reveal();
})();
