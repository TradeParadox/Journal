/* Shared look for members.html and journal.html: dark/light + the three styles. Same storage keys as the home page. */
(function(){
  var h=document.documentElement;
  function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var q=(location.search.match(/skin=(gold|aurora|emerald|plum|ivory)/)||[])[1],sk=q||g('tpd-skin')||'ivory';
  if(!/^(gold|aurora|emerald|plum|ivory)$/.test(sk))sk='ivory';if(q)s('tpd-skin',q);
  var th=g('tpd-theme');if(th!=='light'&&th!=='dark')th=(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches&&!h.hasAttribute('data-default-dark'))?'light':'dark';
  h.setAttribute('data-skin',sk);h.setAttribute('data-theme',th);
  var NAMES={gold:'Classic Gold',aurora:'Forest Aurora',emerald:'Emerald Ledger',plum:'Plum and Rose',ivory:'Ivory and Plum'};
  function logos(k){var suf=k==='gold'?'':'-'+k;if(k==='ivory'&&h.getAttribute('data-theme')==='dark')suf='-ivory-dark';document.querySelectorAll('img[src*="logo-mark"],img[src*="favicon"],link[rel~="icon"][type="image/svg+xml"]').forEach(function(e){var a=e.tagName==='LINK'?'href':'src';e.setAttribute(a,e.getAttribute(a).replace(/(logo-mark|favicon)(-[\w-]+)?\.svg/,'$1'+suf+'.svg'))})}
  var T=window.TPD_THEME={names:NAMES,
    skin:function(){return h.getAttribute('data-skin')},
    setSkin:function(k){if(!NAMES[k])return;h.setAttribute('data-skin',k);s('tpd-skin',k);logos(k);sync()},
    setTheme:function(t){h.setAttribute('data-theme',t);s('tpd-theme',t);sync()},
    toggleTheme:function(){T.setTheme(h.getAttribute('data-theme')==='light'?'dark':'light')}};
  function sync(){document.querySelectorAll('[data-skin-pick]').forEach(function(b){b.setAttribute('aria-checked',b.getAttribute('data-skin-pick')===h.getAttribute('data-skin')?'true':'false')})}
  document.addEventListener('DOMContentLoaded',function(){
    if(!document.querySelector('.aur')){var a=document.createElement('div');a.className='aur';a.setAttribute('aria-hidden','true');a.innerHTML='<i></i><i></i><i></i>';document.body.insertBefore(a,document.body.firstChild)}
    logos(h.getAttribute('data-skin'));
    var host=document.querySelector('[data-tbar]');
    if(host){
      host.innerHTML='<div class="sk"><button type="button" id="skin" aria-label="Choose website style" aria-haspopup="true" aria-expanded="false"><i></i></button><div class="skm" id="skm" role="radiogroup" aria-label="Website style">'+
        Object.keys(NAMES).map(function(k){return '<button type="button" role="radio" data-skin-pick="'+k+'"><i></i>'+NAMES[k]+'</button>'}).join('')+'</div></div>'+
        '<button type="button" class="tgb" id="themeb" aria-label="Switch between dark and light look"><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg><svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg></button>';
      var b=host.querySelector('#skin'),m=host.querySelector('#skm');
      b.addEventListener('click',function(e){e.stopPropagation();var o=m.classList.toggle('on');b.setAttribute('aria-expanded',o)});
      document.addEventListener('click',function(){m.classList.remove('on')});document.addEventListener('keydown',function(e){if(e.key==='Escape')m.classList.remove('on')});
      host.querySelector('#themeb').addEventListener('click',T.toggleTheme);
    }
    document.addEventListener('click',function(e){var p=e.target.closest('[data-skin-pick]');if(!p)return;T.setSkin(p.getAttribute('data-skin-pick'));var m=document.getElementById('skm');if(m)m.classList.remove('on')});
    sync();
  });
  if(window.MutationObserver)new MutationObserver(function(){logos(h.getAttribute('data-skin'));if(typeof window.__tpdRedraw==='function')window.__tpdRedraw()}).observe(h,{attributes:true,attributeFilter:['data-skin','data-theme']});
})();
