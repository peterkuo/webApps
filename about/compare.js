'use strict';
(()=>{
const panel=document.getElementById('sample'),image=panel.querySelector('img'),link=panel.querySelector('a'),items=Array.from(panel.querySelectorAll('button')),output=panel.querySelector('output');
for(const item of items)item.addEventListener('click',()=>{
 for(const button of items)button.setAttribute('aria-pressed',button===item?'true':'false');
 image.alt=image.dataset.name+' · '+item.textContent+' · '+panel.dataset.heading;
 image.src=link.href=item.dataset.src;
 output.textContent=item.dataset.note;
});
})();
