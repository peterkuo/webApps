'use strict';
const q=s=>document.querySelector(s), dialog=q('dialog'), image=q('dialog img');
for(const link of document.querySelectorAll('[data-photo]')){
 link.onclick=e=>{if(!dialog.showModal)return;e.preventDefault();image.src=link.href;image.alt=link.firstChild.alt;dialog.showModal()};
}
q('dialog button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
image.tabIndex=0;
image.setAttribute('role','button');
image.setAttribute('aria-label','Toggle original size');
image.onclick=()=>dialog.classList.toggle('zoom');
image.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();image.click()}};
dialog.onclose=()=>dialog.classList.remove('zoom');
