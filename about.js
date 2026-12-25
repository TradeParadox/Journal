/* About: the logo grows as you read. */
(function(){var sec=SJ.$('ab'),g=SJ.grow(SJ.$('mk')),c=0,t0=0;if(SJ.reduce){g(1,1)}else g(.04,.05);
SJ.tick(function(t,dt){if(!t0)t0=t;var r=sec.getBoundingClientRect();if(r.bottom<-50)return;var s=SJ.clamp((t-t0)/2200),p=innerWidth<=1020?s:Math.max(.62*s,SJ.clamp(-r.top/Math.max(1,r.height-innerHeight*1.15))),q=SJ.damp(c,p,5,dt);if(Math.abs(q-c)<.0002)return;c=q;g(SJ.ease(SJ.clamp(c/.7)),SJ.ease(SJ.clamp((c-.15)/.85)))});SJ.reveal()})();
