(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var server=localStorage.getItem('server')||'http://localhost:3000';
var token=localStorage.getItem('token')||'', user=null, es=null, posts=[], known={}, mode='in';
var navs=document.querySelectorAll('.nav'), pages=document.querySelectorAll('.page');

function show(p){navs.forEach(function(n){if(n.dataset.p===p)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');});
  pages.forEach(function(x){x.classList.toggle('on',x.id==='p-'+p);}); if(p==='news')$('navnews').classList.remove('has');}
navs.forEach(function(n){n.addEventListener('click',function(){show(n.dataset.p);});});
$('popsw').addEventListener('click',function(){var s=$('popsw');s.setAttribute('aria-checked',s.getAttribute('aria-checked')==='true'?'false':'true');});

function api(path,opt){opt=opt||{};opt.headers=Object.assign({'Content-Type':'application/json'},opt.headers||{});
  if(token)opt.headers.Authorization='Bearer '+token;
  return fetch(server+path,opt).then(function(r){return r.json().catch(function(){return {};}).then(function(j){if(!r.ok)throw new Error(j.error||'Request failed');return j;});});}

function setMode(m){mode=m;$('tin').setAttribute('aria-pressed',m==='in');$('tup').setAttribute('aria-pressed',m==='up');
  $('gbtn').textContent=m==='in'?'Sign in':'Create account';$('gt').textContent=m==='in'?'Sign in':'Create your account';
  $('gp').autocomplete=m==='in'?'current-password':'new-password';$('gerr').textContent='';}
$('tin').addEventListener('click',function(){setMode('in');});$('tup').addEventListener('click',function(){setMode('up');});
$('gs').value=server;
$('gform').addEventListener('submit',function(e){e.preventDefault();
  var s=$('gs').value.trim().replace(/\/+$/,''); if(!/^https?:\/\//.test(s)){$('gerr').textContent='Server address must start with http:// or https://';return;}
  server=s; localStorage.setItem('server',server);
  api(mode==='in'?'/login':'/register',{method:'POST',body:JSON.stringify({username:$('gu').value.trim(),password:$('gp').value})})
  .then(function(r){token=r.token;localStorage.setItem('token',token);$('gp').value='';return start();})
  .catch(function(err){$('gerr').textContent=err.message==='Failed to fetch'?'Can’t reach the server.':err.message;});});
$('signout').addEventListener('click',function(){api('/logout',{method:'POST'}).catch(function(){});token='';localStorage.removeItem('token');user=null;if(es)es.close();posts=[];known={};render();$('role').textContent='Signed out';$('gatewrap').classList.add('on');});

function applyUser(){var dev=user.role==='dev';
  $('role').textContent=(dev?'Developer':'Player')+' · '+user.username; $('who').textContent=user.username;
  $('acct').textContent=dev?'Developer':'Player'; $('acctsub').textContent=dev?'Can publish news to all players':'Can read news from the developers';
  $('srvsub').textContent=server; $('gatewrap').classList.remove('on');}
function start(){return api('/me').then(function(u){user=u;applyUser();return api('/news');}).then(function(r){posts=r.news;known={};posts.forEach(function(p){known[p.id]=1;});render();listen();})
  .catch(function(err){token='';localStorage.removeItem('token');$('gatewrap').classList.add('on');throw err;});}

function fmt(t){try{return new Date(t).toLocaleString([], {dateStyle:'medium',timeStyle:'short'});}catch(e){return '';}}
function render(){var f=$('feed');f.textContent='';
  if(!posts.length){var e=document.createElement('div');e.className='glass empty';e.textContent='No news yet. When the developers post an update, it shows up here.';f.appendChild(e);return;}
  posts.forEach(function(p){var c=document.createElement('article');c.className='glass post';
    var h=document.createElement('h3');h.textContent=p.title;var b=document.createElement('p');b.textContent=p.body;
    var m=document.createElement('div');m.className='meta';var l=document.createElement('span');var tg=document.createElement('span');tg.className='tag';tg.textContent='Developers';
    l.appendChild(tg);l.appendChild(document.createTextNode('  '+fmt(p.createdAt)));m.appendChild(l);
    /*DEV*/ if(user&&user.role==='dev'){var d=document.createElement('button');d.className='link';d.textContent='Delete';d.addEventListener('click',function(){api('/news/'+p.id,{method:'DELETE'}).catch(function(){});});m.appendChild(d);} /*/DEV*/
    c.appendChild(h);c.appendChild(b);c.appendChild(m);f.appendChild(c);});}
var tt;function toast(t){var el=$('toast');el.querySelector('b').textContent='New from the developers';el.querySelector('span').textContent=t;el.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){el.classList.remove('show');},5500);}
$('toast').addEventListener('click',function(){$('toast').classList.remove('show');show('news');});
function listen(){if(es)es.close();es=new EventSource(server+'/events?t='+encodeURIComponent(token));
  es.addEventListener('news',function(ev){var p=JSON.parse(ev.data);if(known[p.id])return;known[p.id]=1;posts.unshift(p);render();
    if(user&&user.role==='dev'&&p.author===user.username)return;
    if(!$('p-news').classList.contains('on'))$('navnews').classList.add('has');
    if($('popsw').getAttribute('aria-checked')==='true'){toast(p.title);try{new Notification('New from the developers',{body:p.title});}catch(e){}}});
  es.addEventListener('removed',function(ev){var id=JSON.parse(ev.data).id;posts=posts.filter(function(p){return p.id!==id;});render();});}
try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission();}catch(e){}
/*DEV*/
$('compose').addEventListener('submit',function(e){e.preventDefault();var t=$('nt').value.trim(),b=$('nb').value.trim();if(!t||!b)return;
  api('/news',{method:'POST',body:JSON.stringify({title:t,body:b})}).then(function(){$('nt').value='';$('nb').value='';$('newssub').textContent='Posted to all players.';})
  .catch(function(err){$('newssub').textContent=err.message;});});
/*/DEV*/

if(token)start().catch(function(){});
})();
