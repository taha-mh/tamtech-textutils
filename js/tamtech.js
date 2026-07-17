/* TAM TECH — Shared Module v2 (Self-Contained)
   Theme toggle, engagement tracking, contact widget.
   All widget CSS is injected by this script — no external CSS dependency. */
(function(){
'use strict';

// === CONFIG ===
const CFG={
  email:'support@tam27.store',
  waChannel:'https://www.whatsapp.com/channel/0029VbAozL4FMqrRJcbpJc1K',
  tgChannel:'https://t.me/tam_tech786',
  privateWA:'https://wa.me/923175867622',
  privateLabel:'+92 317 586 7622',
  unlockAt:3, toolPts:1, chPts:2
};
const LS='tam_eng_v2', TK='tam_theme';

// === INJECT CSS (self-contained — does NOT depend on style.css) ===
const widgetCSS=document.createElement('style');
widgetCSS.textContent=`
.tam-fab{position:fixed;right:20px;bottom:20px;z-index:10000;display:flex;flex-direction:column;gap:12px}
.tam-fab-btn{width:52px;height:52px;border-radius:50%;background:var(--bg-card,#0f1729);border:1px solid var(--border-light,#1c2a42);color:var(--text-primary,#e4eaf4);font-size:1.3rem;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 32px rgba(0,0,0,.3);transition:.2s ease;position:relative;z-index:10001}
.tam-fab-btn:hover{transform:scale(1.1);border-color:var(--accent,#00d4ff)}
.tam-fab-contact{background:linear-gradient(135deg,var(--accent,#00d4ff),var(--accent2,#6366f1))!important;color:#fff!important;border:none!important}
.tam-fab-pulse{position:absolute;inset:0;border-radius:50%;background:var(--accent,#00d4ff);animation:tamPing 2s ease-out infinite;z-index:-1}
@keyframes tamPing{0%{transform:scale(1);opacity:.6}75%,100%{transform:scale(2.2);opacity:0}}
.tam-cp{position:fixed;inset:0;z-index:10002;display:none}
.tam-cp.open{display:block}
.tam-cp-overlay{position:absolute;inset:0;background:rgba(0,0,0,.55);backdrop-filter:blur(6px)}
.tam-cp-box{position:absolute;right:20px;bottom:90px;width:340px;max-width:calc(100vw - 40px);background:var(--bg-card,#0f1729);border:1px solid var(--border-light,#1c2a42);border-radius:14px;box-shadow:0 16px 48px rgba(0,0,0,.4);animation:tamSlideUp .3s ease;overflow:hidden;z-index:10003}
@keyframes tamSlideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
.tam-cp-head{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border,#141e30);background:linear-gradient(135deg,rgba(0,212,255,.06),transparent)}
.tam-cp-head h3{font-size:1rem;font-weight:700;margin:0;color:var(--text-primary,#e4eaf4)}
.tam-cp-close{background:none;border:none;color:var(--text-secondary,#7b8faa);font-size:1.5rem;cursor:pointer;line-height:1;padding:0}
.tam-cp-close:hover{color:var(--accent,#00d4ff)}
.tam-cp-body{padding:12px;display:flex;flex-direction:column;gap:8px}
.tam-ci{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:10px;text-decoration:none;color:var(--text-primary,#e4eaf4);border:1px solid var(--border,#141e30);transition:.2s ease;cursor:pointer}
.tam-ci:hover{background:var(--bg-card-hover,#131d33);border-color:rgba(0,212,255,.15);transform:translateX(2px)}
.tam-ci-icon{width:40px;height:40px;border-radius:10px;flex-shrink:0;background:rgba(0,212,255,.08);display:flex;align-items:center;justify-content:center;font-size:1.1rem}
.tam-ci-text{display:flex;flex-direction:column;gap:2px;min-width:0}
.tam-ci-label{font-size:.68rem;text-transform:uppercase;letter-spacing:1px;color:var(--text-muted,#4a5d78);font-weight:600}
.tam-ci-val{font-size:.88rem;color:var(--text-primary,#e4eaf4)}
.tam-ci-val a{color:inherit;text-decoration:none}
.tam-priv.unlocked{border-color:#22c55e;background:rgba(34,197,94,.05)}
.tam-priv.unlocked .tam-ci-icon{background:rgba(34,197,94,.12)}
.tam-priv.unlocked .tam-ci-val a{color:#22c55e;font-weight:700;font-family:'JetBrains Mono',monospace}
.tam-priv.locked{border-style:dashed;opacity:.85}
.tam-lock-note{font-size:.78rem;color:var(--text-secondary,#7b8faa);line-height:1.4}
.tam-prog{height:5px;background:var(--border,#141e30);border-radius:3px;margin-top:8px;overflow:hidden}
.tam-prog-bar{height:100%;background:linear-gradient(90deg,var(--accent,#00d4ff),var(--accent2,#6366f1));border-radius:3px;transition:width .5s}
@media(max-width:640px){.tam-fab{right:14px;bottom:14px}.tam-fab-btn{width:46px;height:46px;font-size:1.15rem}.tam-cp-box{right:14px;bottom:76px;width:calc(100vw - 28px)}}
`;
document.head.appendChild(widgetCSS);

// === STATE ===
function gs(){try{return JSON.parse(localStorage.getItem(LS))||{t:0,c:[]}}catch(e){return{t:0,c:[]}}}
function ss(s){try{localStorage.setItem(LS,JSON.stringify(s))}catch(e){}}
function sc(){const s=gs();return s.t*CFG.toolPts+s.c.length*CFG.chPts}
function unlocked(){return sc()>=CFG.unlockAt}

window.TamTrackUse=function(){const s=gs();s.t+=1;ss(s);refreshPanel()};
function trackCh(w){const s=gs();if(!s.c.includes(w)){s.c.push(w);ss(s);refreshPanel()}}

// === THEME ===
function applyTheme(t){document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem(TK,t)}catch(e){}const b=document.getElementById('tam-tt');if(b)b.innerHTML=t==='light'?'🌙':'☀️'}
function initTheme(){let t='dark';try{t=localStorage.getItem(TK)||'dark'}catch(e){}applyTheme(t)}
function toggleTheme(){const c=document.documentElement.getAttribute('data-theme')||'dark';applyTheme(c==='dark'?'light':'dark')}

// === UI ===
function inject(){
  const fab=document.createElement('div');fab.className='tam-fab';
  fab.innerHTML=`<button id="tam-tt" class="tam-fab-btn" title="Toggle theme">☀️</button><button id="tam-cb" class="tam-fab-btn tam-fab-contact" title="Contact"><span class="tam-fab-pulse"></span>💬</button>`;
  document.body.appendChild(fab);

  const panel=document.createElement('div');panel.className='tam-cp';panel.id='tam-cp';
  panel.innerHTML=`<div class="tam-cp-overlay" id="tam-ov"></div><div class="tam-cp-box"><div class="tam-cp-head"><h3>Contact & Support</h3><button class="tam-cp-close" id="tam-cl">&times;</button></div><div class="tam-cp-body" id="tam-body"></div></div>`;
  document.body.appendChild(panel);

  document.getElementById('tam-tt').addEventListener('click',toggleTheme);
  document.getElementById('tam-cb').addEventListener('click',()=>{document.getElementById('tam-cp').classList.add('open');refreshPanel()});
  document.getElementById('tam-cl').addEventListener('click',()=>document.getElementById('tam-cp').classList.remove('open'));
  document.getElementById('tam-ov').addEventListener('click',()=>document.getElementById('tam-cp').classList.remove('open'));
  refreshPanel();
}

function refreshPanel(){
  const body=document.getElementById('tam-body');if(!body)return;
  const u=unlocked(),pts=sc(),rem=Math.max(0,CFG.unlockAt-pts);
  const pct=Math.min(100,(pts/CFG.unlockAt)*100);
  let priv;
  if(u){
    priv=`<div class="tam-ci tam-priv unlocked"><div class="tam-ci-icon">🔓</div><div class="tam-ci-text"><span class="tam-ci-label">Direct WhatsApp (Members)</span><span class="tam-ci-val"><a href="${CFG.privateWA}" target="_blank" rel="noopener">${CFG.privateLabel}</a></span></div></div>`;
  }else{
    priv=`<div class="tam-ci tam-priv locked"><div class="tam-ci-icon">🔒</div><div class="tam-ci-text"><span class="tam-ci-label">Direct WhatsApp (Members Only)</span><span class="tam-lock-note">Use our tools or join a channel to unlock. ${rem} point${rem===1?'':'s'} to go.</span><div class="tam-prog"><div class="tam-prog-bar" style="width:${pct}%"></div></div></div></div>`;
  }
  body.innerHTML=`
    <a class="tam-ci" href="mailto:${CFG.email}"><div class="tam-ci-icon">✉️</div><div class="tam-ci-text"><span class="tam-ci-label">Email Support</span><span class="tam-ci-val">${CFG.email}</span></div></a>
    <a class="tam-ci" href="${CFG.waChannel}" target="_blank" rel="noopener" data-ch="wa"><div class="tam-ci-icon">📢</div><div class="tam-ci-text"><span class="tam-ci-label">WhatsApp Channel</span><span class="tam-ci-val">Join for updates</span></div></a>
    <a class="tam-ci" href="${CFG.tgChannel}" target="_blank" rel="noopener" data-ch="tg"><div class="tam-ci-icon">✈️</div><div class="tam-ci-text"><span class="tam-ci-label">Telegram Channel</span><span class="tam-ci-val">@tam_tech786</span></div></a>
    ${priv}`;
  body.querySelectorAll('[data-ch]').forEach(el=>el.addEventListener('click',()=>trackCh(el.getAttribute('data-ch'))));
}

// === ANIMATIONS ===
function initAnim(){
  document.querySelectorAll('.tool-card,.link-card').forEach((el,i)=>{el.style.animationDelay=(i*0.06)+'s';el.classList.add('tam-anim-in')});
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('tam-visible');io.unobserve(e.target)}})},{threshold:0.1});
  document.querySelectorAll('.info-content,.tool-box').forEach(el=>{el.classList.add('tam-scroll-reveal');io.observe(el)});
}

// === INIT ===
initTheme();
function boot(){inject();initAnim()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
