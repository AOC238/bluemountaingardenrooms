/* The film shown after someone asks for a quote, on the website and both designers.
   When the sales film is ready: put the file in the video folder and name it here,
   for example 'video/sales-film.mp4'. It then also fills the film slot on the front page.
   Until then the thank-you screens show the walkthrough. */
const SALES_FILM='video/sales-film.mp4';

(()=>{const base=new URL('.',document.currentScript.src),at=p=>new URL(p,base).href;
window.BM_FILM=SALES_FILM?at(SALES_FILM):'';
const src=window.BM_FILM||at('video/garden-room-walkthrough.mp4'),pic=at(SALES_FILM?'img/dusk.jpg':'img/walkthrough.jpg');
const title=SALES_FILM?'Watch this before we ring':'While you wait, see how we build',cue=SALES_FILM?'Watch the film':'Play the film';
const css=document.createElement('style');css.textContent=`.tyf{margin-top:22px}.tyf h3{font-size:22px;line-height:1.2;margin:0 0 12px}.tyf div{position:relative;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#12263a}.tyf img,.tyf video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.tyf video{object-fit:contain}.tyf [hidden]{display:none}.tyf button{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:rgba(10,24,38,.28);cursor:pointer;font:inherit;display:grid;place-items:center}.tyf span{display:inline-flex;align-items:center;gap:12px;min-height:56px;padding:0 26px;border-radius:8px;background:#fff;color:#12263a;font-weight:600;font-size:19px}.tyf button:hover{background:rgba(10,24,38,.4)}.tyf button:focus-visible{outline:3px solid #fff;outline-offset:-7px}`;document.head.append(css);
for(const h of document.querySelectorAll('[data-film]')){h.className='tyf';h.innerHTML=`<h3>${title}</h3><div><video playsinline preload="none" hidden aria-label="${SALES_FILM?'Film from Blue Mountain':'How we build a garden room, a computer illustration with captions'}"></video><img src="${pic}" alt="" loading="lazy"><button type="button"><span><svg width="15" height="17" viewBox="0 0 15 17" aria-hidden="true"><path d="M0 0l15 8.5L0 17z" fill="currentColor"/></svg>${cue}</span></button></div>`;
 const v=h.querySelector('video'),i=h.querySelector('img'),b=h.querySelector('button'),rest=()=>{v.pause();v.hidden=true;i.hidden=b.hidden=false};
 b.onclick=()=>{if(!v.src)v.src=src;v.hidden=false;i.hidden=b.hidden=true;v.controls=true;v.currentTime=0;v.focus();v.play().catch(()=>{})};
 v.addEventListener('ended',()=>{if(document.fullscreenElement)document.exitFullscreen();rest()});
 h.closest('dialog').addEventListener('close',rest)}
})();

/* close the menu when someone clicks away or presses Escape */
document.addEventListener('click',e=>{const m=document.querySelector('.menu[open]');if(m&&!m.contains(e.target))m.open=false});
document.addEventListener('keydown',e=>{const m=document.querySelector('.menu[open]');if(m&&e.key==='Escape'){m.open=false;m.querySelector('summary').focus()}});
