/* Members' gate: Discord sign-in, then a role check on the server. Lessons are protected by the database rules, not by this file. */
var Gate=(function(){
var $=SJ.$,esc=SJ.esc,C=window.TPD_CONFIG||{},S=SJ.soc,g=$('gate'),box=$('in'),sb=null,done=null,opened=false,DOOR='<div class="arch"><div class="mark" aria-hidden="true">'+SJ.mark+'</div></div>',TIER={foundations:'Foundations',live:'Live mentorship','one-to-one':'One-to-one',member:'Member'};
var home=new URL('members.html',location.href).href;
function view(h){box.hidden=true;g.hidden=false;g.innerHTML='<div class="gate">'+h+'</div>'}
function load(){view('<div class="spin"></div><p class="lead" role="status">Checking your access.</p>')}
function out(msg){view(''+DOOR+'<h1><span>The members\' area.</span></h1><p class="lead">Your lessons, live sessions, journal and checklist, in one place.</p><div class="ct"><button class="b p" id="go" style="min-height:60px">'+SJ.icon.discord.replace('<svg','<svg width="24" height="24" fill="currentColor"')+'Continue with Discord</button></div><p class="fine-print" id="gm" role="alert">'+esc(msg||'')+'</p><p class="fine-print">Discord shares your name, photo and email with this site. Your role in the SJ Trades server is checked to open the right lessons. Not a member yet? <a href="index.html#plans" style="text-decoration:underline">See the plans</a>.</p>');$('go').onclick=go}
function no(msg,retry){view(''+DOOR+'<h1><span>Almost</span><span class="g">there.</span></h1><p class="lead">'+esc(msg)+'</p><div class="ct">'+(S.discord?'<a class="b p" href="'+esc(S.discord)+'" target="_blank" rel="noopener">Open the Discord server</a>':'')+'<button class="b'+(S.discord?'':' p')+'" id="re">Check again</button><button class="b" id="so">Sign out</button></div>'+(retry?'':'<p class="fine-print">If a role was just added, give Discord a minute, then check again.</p>'));$('re').onclick=check;$('so').onclick=leave}
var CLOSED='Member login is closed right now. Your lessons are safe. Please message me and I\'ll open it again.';
/* Ask the login service if it is awake first, so a paused project shows a message and not a browser error. */
function awake(){var a=new AbortController(),t=setTimeout(function(){a.abort()},9000);return fetch(C.SUPABASE_URL+'/auth/v1/health',{mode:'no-cors',signal:a.signal}).then(function(){clearTimeout(t);return true})}
function go(){var b=$('go');b.disabled=true;$('gm').textContent='';awake().catch(function(){return false}).then(function(ok){if(!ok){b.disabled=false;$('gm').textContent=CLOSED;return}
  return sb.auth.signInWithOAuth({provider:'discord',options:{redirectTo:home}}).then(function(r){if(r.error){b.disabled=false;$('gm').textContent='Discord login could not start. Please try again.'}})})}
function leave(){if(SJ.preview){location.href='index.html';return}sb.auth.signOut().then(function(){opened=false;who(null);history.replaceState(null,'',location.pathname);out()})}
function who(m){var w=$('whoami');if(!w)return;w.innerHTML=m?(/^https:\/\//.test(m.photo||'')?'<img class="av" src="'+esc(m.photo)+'" alt="" referrerpolicy="no-referrer">':'')+'<button class="b" id="wso">Sign out</button>':'';if(m)$('wso').onclick=leave}
function open(m){if(opened)return;opened=true;who(m);g.hidden=true;box.hidden=false;done(m,sb)}
function check(){load();sb.auth.getSession().then(function(s){var ses=s.data&&s.data.session;if(!ses){out(/error_description=/.test(location.href)?'Discord login was not completed. Please try again.':'');return}
  return sb.functions.invoke('discord-member').then(function(res){var d=res.data;if(res.error||!d||d.error){no('Your role could not be checked right now. Please try again in a moment.',true);return}
    if(!d.is_member){no(d.reason==='no_discord'?'You are signed in, but not with Discord. Sign out, then use "Continue with Discord".':d.in_server===false?'Your Discord account is not in the SJ Trades server yet. Join the server, then check again.':'You are in the server, but your account doesn\'t have a member role yet. Once it is added, this page opens for you.');return}
    open({name:d.name||'member',tier:TIER[d.tier]||d.tier||'Member',photo:(ses.user.user_metadata||{}).avatar_url})})}).catch(function(){out(CLOSED)})}
return{start:function(fn){done=fn;
  if(SJ.preview){box.insertAdjacentHTML('beforebegin','<div class="exb np" style="margin:0 0 34px">Example view. The lessons, dates and trades here are made up.</div>');open({name:'Asha',tier:'Live mentorship'});return}
  if(!window.supabase||!C.SUPABASE_URL||!C.SUPABASE_ANON_KEY||/YOUR/.test(C.SUPABASE_ANON_KEY)){out('Member login could not load. Check your connection and refresh the page.');$('go').disabled=true;return}
  sb=supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY,{auth:{persistSession:true,detectSessionInUrl:true}});
  sb.auth.onAuthStateChange(function(e){if(e==='SIGNED_OUT'&&opened){opened=false;who(null);out()}});check()}};
})();
