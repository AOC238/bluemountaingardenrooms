// Asks visitors if Google Analytics may use cookies, and tells Analytics about enquiries from people who say yes.
// The starting answer is always no: see "Google tag" in build.py, which runs before Google's code.
(()=>{
const KEY='bm-stats-choice',HALF_YEAR=182*864e5,base=document.currentScript.src.replace(/choice\.js.*$/,'');
let box;
const saved=()=>{try{const c=JSON.parse(localStorage.getItem(KEY));if(c&&Date.now()-c.at<HALF_YEAR)return c.ok}catch{}return null};
let yes=saved()===true;
const event=(n,d)=>{if(yes)gtag('event',n,d||{})};
document.addEventListener('bm-sent',e=>{if(e.detail==='quote')event('generate_lead',{enquiry:'quote'});else if(e.detail==='message')event('generate_lead',{enquiry:'message'})});
document.addEventListener('click',e=>{if(e.target.closest('a[href^="tel:"]'))event('phone_tap')});
function clear(){const h=location.hostname.replace(/^www\./,'');for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^_ga/.test(n))for(const d of['','; domain='+h,'; domain=.'+h])document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d}}
function choose(ok){yes=ok;try{localStorage.setItem(KEY,JSON.stringify({ok,at:Date.now()}))}catch{}
 gtag('consent','update',{analytics_storage:ok?'granted':'denied'});if(!ok)clear();box.remove();box=null}
function ask(focus){if(box)return;box=document.createElement('section');box.className='ckc';box.setAttribute('aria-label','Cookie choice');
 box.innerHTML='<p><b>Can we use cookies to count visits?</b> They show us which pages people find useful. The site works the same either way. <a href="'+base+'privacy-policy/#analytics">More about this</a></p><div><button type="button" data-no>No thanks</button><button type="button" data-yes>Yes, that’s fine</button></div>';
 box.querySelector('[data-no]').onclick=()=>choose(false);box.querySelector('[data-yes]').onclick=()=>choose(true);
 document.body.append(box);if(focus)box.querySelector('[data-no]').focus()}
const css=document.createElement('style');css.textContent='.ckc{position:fixed;z-index:30;left:16px;bottom:16px;width:min(420px,calc(100vw - 32px));box-sizing:border-box;background:#fff;color:#14242F;border:1px solid #D3DADF;border-radius:12px;padding:16px 18px 18px;box-shadow:0 8px 32px rgba(15,33,45,.28);font:16px/1.45 "Albert Sans","Helvetica Neue",Arial,sans-serif}@media(min-width:821px){body:not(:has(footer.ft)) .ckc{left:auto;right:16px}}.ckc p{margin:0}.ckc a{color:#164C77}.ckc div{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.ckc button{min-height:46px;border-radius:99px;border:1.5px solid #14242F;background:#fff;color:#14242F;font-family:inherit;font-size:16px;font-weight:600;line-height:1.2;cursor:pointer}.ckc button:hover{background:#EEF2F4}.ckc button:focus-visible{outline:3px solid #1F6296;outline-offset:2px}.ckc-l{background:none;border:0;padding:0;margin:0;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer;display:block;text-align:left}';document.head.append(css);
function ready(){const p=[...document.querySelectorAll('footer a[href*="privacy-policy"]')].pop();if(p){const b=document.createElement('button');b.type='button';b.className='ckc-l';b.textContent='Cookie choice';b.onclick=()=>ask(true);p.after(b)}
 if(!yes)clear();if(saved()===null)ask(false)}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',ready):ready();
})();
