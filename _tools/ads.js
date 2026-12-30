// Google Ads enquiry tracking. Only people who arrive from a Google ad are asked.
// Nothing is loaded from Google, and nothing is stored for it, until the visitor says yes.
(()=>{
const A=/*ADS*/{},KEY='bm-ad-choice',HALF_YEAR=182*864e5,base=document.currentScript.src.replace(/ads\.js.*$/,'');
let loaded=false,box;
const saved=()=>{try{const c=JSON.parse(localStorage.getItem(KEY));if(c&&Date.now()-c.at<HALF_YEAR)return c.ok}catch{}return null};
const save=ok=>{try{localStorage.setItem(KEY,JSON.stringify({ok,at:Date.now()}))}catch{}};
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
function start(){if(loaded)return;loaded=true;
 gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
 gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted'});
 gtag('js',new Date());gtag('config',A.id,{allow_ad_personalization_signals:false});
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(A.id);document.head.append(s)}
function clear(){const h=location.hostname.replace(/^www\./,'');for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^_g(cl|ac)/.test(n))for(const d of['','; domain='+h,'; domain=.'+h])document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d}}
const count=what=>{if(loaded&&A[what])gtag('event','conversion',{send_to:A.id+'/'+A[what]})};
document.addEventListener('bm-sent',e=>count(e.detail));
document.addEventListener('click',e=>{if(e.target.closest('a[href^="tel:"]'))count('call')});
function choose(ok){const had=loaded;save(ok);box.remove();box=null;if(ok)start();else{clear();if(had)location.reload()}}
function ask(focus){if(box)return;box=document.createElement('section');box.className='adc';box.setAttribute('aria-label','Cookie choice');
 box.innerHTML='<p><b>Can we use a cookie to see if our ads work?</b> If you came from a Google ad, it tells us whether that ad led to an enquiry. The site works the same either way. <a href="'+base+'privacy-policy/#ads">More about this</a></p><div><button type="button" data-no>No thanks</button><button type="button" data-yes>Yes, that’s fine</button></div>';
 box.querySelector('[data-no]').onclick=()=>choose(false);box.querySelector('[data-yes]').onclick=()=>choose(true);
 document.body.append(box);if(focus)box.querySelector('[data-no]').focus()}
const css=document.createElement('style');css.textContent='.adc{position:fixed;z-index:30;left:16px;bottom:16px;width:min(430px,calc(100vw - 32px));box-sizing:border-box;background:#fff;color:#14242F;border:1px solid #D3DADF;border-radius:10px;box-shadow:0 8px 32px rgba(15,33,45,.22);padding:18px;font:16px/1.45 "Albert Sans","Helvetica Neue",Arial,sans-serif}@media(min-width:821px){.adc{left:auto;right:16px}}.adc p{margin:0}.adc a{color:#164C77}.adc div{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.adc button{min-height:46px;border-radius:99px;border:1.5px solid #14242F;background:#fff;color:#14242F;font-family:inherit;font-size:16px;font-weight:600;line-height:1.2;cursor:pointer}.adc button:hover{background:#EEF2F4}.adc button:focus-visible{outline:3px solid #1F6296;outline-offset:2px}.adc-l{background:none;border:0;padding:0;margin:0;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer;display:block;text-align:left}';document.head.append(css);
function ready(){const p=[...document.querySelectorAll('footer a[href*="privacy-policy"]')].pop();if(p){const b=document.createElement('button');b.type='button';b.className='adc-l';b.textContent='Cookie choice';b.onclick=()=>ask(true);p.after(b)}
 const c=saved();if(c===true)start();else if(c===null&&/[?&](gclid|gbraid|wbraid)=/.test(location.search))ask()}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',ready):ready();
})();
