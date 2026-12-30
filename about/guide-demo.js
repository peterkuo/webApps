'use strict';
(() => {
 const all=s=>Array.from(document.querySelectorAll(s)),one=s=>document.querySelector(s);
 const choices=all('[data-pick]'),photos=all('figure img'),bar=one('.keys');
 let at=0;
 function show(n){
  for(const button of choices)button.setAttribute('aria-pressed',String(+button.dataset.pick===n));
  for(const photo of photos){
   photo.src=photo.dataset.base+(n?'':'-start')+'.png';
   photo.alt=photo.dataset.label+' · '+choices[n].textContent+' · '+choices[n].dataset.note;
  }
  one('.reply').textContent=choices[n].dataset.note;
 }
 function update(wrong=false){
  if(!bar)return;
  const letters=Array.from(bar.dataset.letters);
  bar.querySelector('output').textContent=(wrong?'×  ':'')+letters.map((c,i)=>i<at?c:'·').join(' ')+'    '+at+'/4'+(at===4?'  ✓':'');
  for(const key of all('[data-code]')){
   key.classList.toggle('target',key.dataset.code===bar.dataset.codes.split(' ')[at]);
   if(key.classList.contains('target'))key.setAttribute('aria-current','step');else key.removeAttribute('aria-current');
  }
 }
 function hit(code){
  if(at===4)return;
  const ok=bar.dataset.codes.split(' ')[at]===code;
  if(ok)at++;
  if(ok&&(at===2||at===4))show(at===4?1:0);
  update(!ok);
 }
 for(const c of choices)c.onclick=()=>{show(+c.dataset.pick);at=+c.dataset.pick?4:2;update()};
 if(bar){
  for(const b of all('[data-code]'))b.onclick=()=>hit(b.dataset.code);
  bar.onkeydown=e=>{if(!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.repeat&&!e.isComposing&&/^Key[A-Z]$/.test(e.code)){e.preventDefault();hit(e.code)}};
  update();
 }
 one('.reset').onclick=()=>{show(0);at=0;update();if(bar)one('.target').focus()};
 show(0)
})();
