'use strict';
(()=>{
const locales={'en':'English','zh-TW':'繁體中文','zh-CN':'简体中文',ja:'日本語',ko:'한국어',es:'Español',pt:'Português',fr:'Français',de:'Deutsch',it:'Italiano',ru:'Русский',tr:'Türkçe',ar:'العربية',hi:'हिन्दी',bn:'বাংলা',id:'Bahasa Indonesia',vi:'Tiếng Việt',th:'ไทย'};
const current=new URL(location.href).searchParams.get('lang');
const lang=Object.hasOwn(locales,current)?current:'en';
if(lang!=='en'&&lang!=='zh-TW')for(const a of document.querySelectorAll('a[href]')){
 const url=new URL(a.href);
 if(url.origin!=='https://peterkuo.github.io')continue;
 if(url.pathname.startsWith('/webApps/about/zh-tw/'))continue;
 if(url.searchParams.get('lang')==='en'||url.pathname.startsWith('/webApps/about/')&&url.pathname.endsWith('/')){
  url.searchParams.set('lang',lang);a.href=url.href;
 }
}
const quiz=document.querySelector('[data-quiz]');
if(quiz){
const buttons=[...quiz.querySelectorAll('[data-result]')],status=quiz.querySelector('output'),again=quiz.querySelector('.again');
buttons.forEach(b=>b.onclick=()=>{for(const other of buttons)other.setAttribute('aria-pressed',String(b===other));
status.textContent=b.dataset.result==='yes'?'Correct. '+quiz.dataset.quiz:'Try again. '+quiz.dataset.quiz;again.hidden=false});
again.onclick=()=>{buttons.forEach(b=>b.removeAttribute('aria-pressed'));status.textContent='';again.hidden=true;buttons[0].focus()};
}
})();
