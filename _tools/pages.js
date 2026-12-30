// contact and review forms, through the same email service as quotes
if($('mf'))$('mf').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,kind=f.dataset.kind,val=i=>$(i)?.value.trim()||'';
 for(const i of['f-name','f-phone','f-email','f-text'])if($(i)&&!$(i).reportValidity())return;
 const b=f.querySelector('button'),t=b.textContent,D=$('mfd'),say=h=>{D.innerHTML=h;D.hidden=false;D.focus()};b.disabled=true;b.textContent='Sending';
 const text=val('f-text')+($('f-ok')?'\n\nOK to publish with first name and area: '+($('f-ok').checked?'yes':'no'):'');
 try{const x=await fetch(LEADS,{method:'POST',headers:{'content-type':'text/plain;charset=utf-8'},body:JSON.stringify({source:'website',name:val('f-name'),phone:val('f-phone')||'not given',email:val('f-email'),area:val('f-area'),size:kind+' from the website',design:text,news:false,company:val('f-x2')}),signal:AbortSignal.timeout(30000)});
  if(!x.ok||!(await x.json()).ok)throw 0;if(kind!='Review')document.dispatchEvent(new CustomEvent('bm-sent',{detail:'message'}));f.hidden=true;say(kind=='Review'?'<h3>Thank you</h3><p>We have your review.</p>':'<h3>Thanks, we have your message</h3><p>We’ll get back to you. If it’s urgent, ring <a href="tel:0863644077">086 364 4077</a>.</p>')}
 catch{const q=encodeURIComponent;say(`<h3>That didn’t send</h3><p>Please <a href="mailto:bluemountaingardenrooms123@gmail.com?subject=${q(kind+' from the website')}&body=${q(text+'\n\n'+val('f-name')+'\n'+val('f-phone'))}">email it to us</a> or ring <a href="tel:0863644077">086 364 4077</a>.</p>`)}
 finally{b.disabled=false;b.textContent=t}});
// gallery
if($('big')){const B=$('big');for(const b of document.querySelectorAll('[data-big]'))b.onclick=()=>{const i=b.querySelector('img');B.querySelector('img').src=b.dataset.big;B.querySelector('img').alt=B.querySelector('span').textContent=i.alt;B.querySelector('[data-quote]').dataset.wood=/black/i.test(i.alt)?'Black timber':/cedar/i.test(i.alt)?'Red cedar':'';B.showModal()};B.addEventListener('click',e=>{if(e.target===B||e.target.closest('button'))B.close()})}
let topIn=true,endIn=false;const io=new IntersectionObserver(es=>{for(const e of es){if(e.target.id==='top')topIn=e.isIntersecting;else endIn=e.isIntersecting}$('dock')?.classList.toggle('up',!topIn&&!endIn)});io.observe($('top'));if($('quote'))io.observe($('quote'));
