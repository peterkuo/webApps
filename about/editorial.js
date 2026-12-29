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
const sample=q('#sample');
if(sample)run(document.body.dataset.guide);
function run(slug){
 const show=html=>{sample.innerHTML=html;q('#try').hidden=false};
 function button(label,fn){let b=document.createElement('button');b.textContent=label;b.onclick=fn;sample.append(b);return b}
 const out=()=>q('#sample output'),set=t=>out().textContent=t;
 const clock=t=>[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':');
 if(slug==='emboss-label'){
  show('<div id="dial" aria-hidden="true"></div><label>Letter <select>'+Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',x=>'<option>'+x+'</option>').join('')+'</select></label><output class="tape"></output>');
  const wheel=q('select');wheel.value='P';
  function turn(delta){wheel.selectedIndex=(wheel.selectedIndex+delta+26)%26;
   q('#dial').innerHTML=[-2,-1,0,1,2].map(i=>'<b style="display:inline-block;transform:rotate('+i*19+'deg) translateY(-54px);position:absolute;left:calc(50% - 12px);width:24px;top:60px;'+(i?'':'background:#fff;color:#153735;border-radius:6px')+'">'+wheel.options[(wheel.selectedIndex+i+26)%26].value+'</b>').join('')}
  q('#dial').style.cssText='position:relative;margin:0 auto 10px;width:180px;height:90px;border-radius:90px 90px 0 0;text-align:center;background:#193834;color:white';
  wheel.onchange=()=>turn(0);turn(0);
  button('Previous',()=>turn(-1));
  button('Next',()=>turn(1));
  button('Press',()=>set((out().textContent+wheel.value).slice(0,20)));
  button('Clear strip',()=>set(''));
  for(const [name,color] of [['Blue','#264c7a'],['Red','#962536'],['Black','#191919']])button(name+' tape',()=>{out().style.backgroundColor=color;out().setAttribute('aria-label',name+' tape')});
 }else if(slug==='checkers'){
  show('<div class="board" role="group" aria-label="Double jump exercise"></div><output></output>');
  const route=[9,18,27],board=q('.board');
  function position(n){
   board.replaceChildren();const k=Math.max(n-1,0);
   set(['Select the black piece on 9.','Jump over 14 onto 18.','Same piece. Jump over 23 onto 27.','Two pieces captured in one turn.'][n]);
   for(let i=0;i<64;i++){
    const y=i>>3,x=i%8,no=32-y*4-Math.floor(x/2);
    if(!((x+y)%2)){board.append(document.createElement('i'));continue}
    const cell=document.createElement('button'),black=[2,4,5,12,16,route[k]].includes(no),white=[14,23,25,28,30,32].slice(k).includes(no);
    cell.disabled=no!==route[n];cell.setAttribute('aria-label',(black?'Black ':white?'White ':'Square ')+no);
    cell.innerHTML=black||white?`<b class="${white?'light':''}">${no}</b>`:String(no);
    cell.onclick=()=>{position(n+1);(board.querySelector(':enabled')||q('#sample>button')).focus()};board.append(cell)
   }
  }
  position(0);button('Reset board',()=>position(0))
 }else if(slug==='ie-vat-split'){
  show('<p>Example at 23% VAT · Choose the figure on your quote.</p><output></output>');
  button('€1,230 incl. VAT',()=>set('€1,230 ÷ 1.23 = €1,000 net · €230 VAT'));
  button('€1,000 excl. VAT',()=>set('€1,000 × 1.23 = €1,230 gross · €230 VAT'));
  button('Clear example',()=>set(''));button('Include in turnover',()=>set('€41,000 + €1,000 = €42,000 · €500 below the services threshold'));
 }else if(slug==='us-plan-showdown'){
  show('<p>2026 example · Choose annual allowed charges. Figures include premiums and the assumed HSA adjustments.</p><output></output>');
  button('Clear example',()=>set(''));for(const [bill,h,p] of [['0','347','2,520'],['3,000','3,347','3,520'],['4,500','3,887','3,820'],['10,000','4,987','4,920'],['25,000','6,847','5,520']])button('$'+bill,()=>set('At $'+bill+' · HDHP $'+h+'   /   PPO $'+p));
 }else if(slug==='typing-studio'){
  show('<p>Type 2, 8, 3 on the number row or tap the keys below.</p><output></output>');
  let i=0;const word='ㄉㄚˇ',seq='283';const key=k=>{if(seq[i]===k)i++;set(i===3?'ㄉㄚˇ · 打':word.slice(0,i)+'   Next key '+seq[i])};
  [...seq].forEach((k,j)=>button(k+' · '+word[j],()=>key(k)));button('Try again',()=>{i=0;key('')});key('');
  document.addEventListener('keydown',e=>{if(!dialog.open&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.repeat&&seq.includes(e.key))key(e.key)});
 }else if(slug==='simple-stopwatch'||slug==='timer'){
  const timer=slug==='timer';
  show('<output class="clock" aria-live="off">00:00</output>');
  let raw='',elapsed=0,start=0,id=0,down=false,seconds=0;
  function stop(){clearInterval(id);id=0;toggle.textContent='Start';reset.disabled=false}
  function display(){let t=elapsed+(id?performance.now()-start:0);if(down&&t>=seconds*1000||!down&&t>=5999000){stop();elapsed=0;set(down?'00:00':'99:59');raw='';seconds=0;return}set(clock(down?Math.ceil(seconds-t/1000):Math.floor(t/1000)))}
  if(timer)for(let k of '1234567890')button(k,()=>{if(id)stop();if(elapsed)raw='';elapsed=0;raw=(raw+k).slice(-4);seconds=Math.min(5999,Math.floor(+raw/100)*60+Number(raw)%100);set(clock(seconds))});
  const reset=button(timer?'Clear':'Reset',()=>{stop();raw='';elapsed=seconds=0;set('00:00')});
  const toggle=button('Start',()=>{if(id){elapsed+=performance.now()-start;stop();display();toggle.textContent='Resume'}else{down=seconds>0;start=performance.now();toggle.textContent='Pause';reset.disabled=!timer;id=setInterval(display,100);display()}});
 }else if(slug==='big-text-board'){
  show('<label>Short message <input maxlength="45" value="Meet me at Door 3"></label><output></output>');
  const f=q('input'),fit=()=>{set(f.value);out().style.fontSize=Math.min(78,Math.max(22,1.55*sample.clientWidth/Math.max(1,f.value.length)))+'px'};
  f.oninput=fit;fit();button('Shorten',()=>{f.value='Door 3';fit()});button('Clear',()=>{f.value='';fit()});
 }else if(slug==='scrolling-text'){
  show('<div class="banner"><span></span><span></span><span></span></div><p>Play the sequence or advance one phone at a time, from right to left. The actual phones start separately.</p>');
  const spans=sample.querySelectorAll('span');let n=0;
  const display=()=>spans.forEach((s,i)=>s.textContent=i===2-n?'HOME':'');
  let id=0;
  function stop(){clearInterval(id);id=0;play.textContent='Play sequence';spans.forEach(s=>s.getAnimations().forEach(a=>a.cancel()))}
  const play=button('Play sequence',()=>{if(id)return stop();
   play.textContent='Stop';n=0;display();animate();
   id=setInterval(()=>{if(n===2)return stop();n++;display();animate()},1100)});
  function animate(){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)spans[2-n].animate([{opacity:.3,transform:'translateX(5px)'},{opacity:1,transform:'translateX(0)'}],{duration:350})}
  display();button('Next phone',()=>{stop();n=(n+1)%3;display()});button('Restart',()=>{stop();n=0;display()});
 }else if(slug==='pdf-forge'){
  show('<p>Move the cover to the front and turn the attachment upright.</p><div id="pages"></div><output></output>');
  let pos=1,angle=270;
  function render(){const pages=['Quote',`Annex ${angle}°`];pages.splice(pos,0,'Cover');q('#pages').innerHTML=pages.map(x=>'<span class="paper"><i aria-hidden="true" style="display:block;margin:5px auto;width:28px;height:36px;background:linear-gradient(#205045 0 14%,transparent 14%),repeating-linear-gradient(white 0 5px,#84a29b 5px 6px);border:1px solid #205045;transform:rotate('+(x.startsWith('Annex')?angle:0)+'deg)"></i>'+x+'</span>').join('');set(!angle&&!pos?'Ready to review':'')}
  button('Cover left',()=>{pos=Math.max(0,pos-1);render()});button('Cover right',()=>{pos=Math.min(2,pos+1);render()});button('Turn annex 90°',()=>{angle=(angle+90)%360;render()});button('Start over',()=>{pos=1;angle=270;render()});render()
 }else if(slug==='counter'){
  show('<output class="clock">0</output>');let n=0;
  button('+1',()=>set(++n));button('−1',()=>set(n=Math.max(0,n-1)));button('Clear sample',()=>set(n=0))
 }else if(slug==='mental-math'){
  show('<p>41 − 24 = ?</p><output></output>');[27,15,17,25].forEach(n=>button(n,()=>set(n===17?'Yes! 41 − 20 − 4 = 17.':'Try taking 20 away first.')));button('Clear answer',()=>set(''))
 }else if(slug==='times-grid'){
  show('<output class="tiles"></output>');let h=7;const paint=()=>set(('● '.repeat(15-h).trim()+'\n').repeat(h)+h+' × '+(15-h)+' = 56');paint();button('Swap rows and columns',()=>{h=15-h;paint()});button('Reset grid',()=>{h=7;paint()})
 }else if(slug==='time-dial'){
  show('<label>Minutes after 2 pm <input type="range" min="0" max="120" value="50"></label><output></output><svg role="img" aria-label="Clock face" width="164" height="164" viewBox="-54 -54 108 108"><circle r="52" fill="#fff"/><g stroke="#26574d">'+Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0 -42V-48"/>`).join('')+'<path id="hour" stroke-width="5" d="M0 0V-28"/><path id="minute" stroke-width="2" d="M0 0V-40"/></g></svg>');
  const f=q('input');f.oninput=()=>{const m=+f.value;set(clock(120+m)+' pm');q('#hour').setAttribute('transform','rotate('+(60+m*.5)+')');q('#minute').setAttribute('transform','rotate('+6*m+')')};f.oninput();button('Reset clock',()=>{f.value=50;f.oninput()})
 }else if(slug==='note-paper'){
  show('<p>Draw with a finger or mouse. Hold a second finger still, or drag with the right mouse button to erase.</p><canvas width="960" height="320" aria-label="Disposable sketch pad"></canvas>');
  const c=q('canvas'),ctx=c.getContext('2d'),active=new Map();
  const pt=e=>[e.offsetX*960/c.clientWidth,e.offsetY*320/c.clientHeight];
  c.oncontextmenu=e=>e.preventDefault();c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);active.set(e.pointerId,pt(e))};
  c.onpointermove=e=>{const prev=active.get(e.pointerId);if(!prev)return;const erase=active.size>1||Boolean(e.buttons&2);ctx.globalCompositeOperation=erase?'destination-out':'source-over';ctx.strokeStyle='#203e92';ctx.lineCap='round';ctx.lineWidth=erase?38:5;ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(...pt(e));ctx.stroke();active.set(e.pointerId,pt(e))};
  c.onlostpointercapture=e=>active.delete(e.pointerId);button('Clear sample',()=>ctx.clearRect(0,0,960,320));
 }
}

// The examples below use local state, public facts and invented practice data only.
function mountExample(play){
 const root=document.querySelector('#sample');
 document.querySelector('#try').hidden=false;
 let clean=[];
 function start(){
  clean.forEach(f=>f());clean=[];root.replaceChildren();
  const make=(tag,cls='',parent=root)=>{const e=document.createElement(tag);e.className=cls;parent.append(e);return e};
  const prompt=make('p','question'),surface=make('div','stage'),controls=make('div','operations'),result=make('output','out');
  result.setAttribute('aria-live','polite');
  const say=t=>result.textContent=t,ask=t=>prompt.textContent=t;
  const paint=(text,style={})=>{surface.textContent=text;Object.assign(surface.style,style)};
  const btn=(name,fn,parent=controls)=>{const b=make('button','',parent);b.textContent=name;b.type='button';b.onclick=()=>fn(b);return b};
  const choose=(title,items,show)=>{ask(title);items.forEach((x,i)=>btn(x,()=>{for(const b of controls.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.textContent===x));show(i,x)}));controls.firstChild.click()};
  const compare=(title,items)=>choose(title,Object.keys(items),(i,x)=>paint(items[x]));
  const quiz=(title,problem,items)=>{ask(title);paint(problem);for(const [k,v]of Object.entries(items))btn(k,()=>say(v))};
  const slides=(title,pages)=>{ask(title);let n=0;const turn=d=>{n=(n+d+pages.length)%pages.length;paint(pages[n]);say('Card '+(n+1)+' of '+pages.length)};btn('Previous',()=>turn(-1));btn('Next',()=>turn(1));turn(0)};
  const range=(label,min,max,v,fn,step=1)=>{
   const l=make('label','level',controls);l.textContent=label;const e=make('input','',l);
   Object.assign(e,{type:'range',min,max,step,value:v});e.oninput=()=>fn(+e.value);e.oninput();return e
  };
  function field(label,v,fn,max=44){const l=make('label','level',controls);l.textContent=label;
   const f=make('input','',l);f.autocomplete='off';f.maxLength=max;f.value=v;f.spellcheck=false;f.oninput=()=>fn(f.value);f.oninput();return f}
  function draw(fn,h=160){
   surface.replaceChildren();const c=make('canvas','draw',surface);c.width=600;c.height=h*2;const g=c.getContext('2d');g.scale(2,2);g.fillStyle='#fcfbf6';g.fillRect(0,0,300,h);g.font='bold 16px system-ui';g.textAlign='center';g.fillStyle='#17544c';g.strokeStyle='#17544c';g.lineWidth=2;fn(g)
  }
  const line=(g,x,y,X,Y)=>{g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
  const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
  const pad=n=>String(n).padStart(2,'0'),time=n=>{n=(n+1440)%1440;return pad(Math.floor(n/60))+':'+pad(n%60)};
  const every=(f,d)=>{let timer=setInterval(f,d);clean.push(()=>clearInterval(timer));return()=>clearInterval(timer)};
  function hills(g,x=0,c='#17634e'){g.fillStyle=c;g.beginPath();g.moveTo(0,150);for(const [a,b] of [[60,70],[95,105],[165,25],[236,113],[269,82],[310,150]])g.lineTo(x+a,b);g.fill()}
  function chess(title,items){choose(title,items.map(a=>a[0]),i=>{paint(items[i][1],{fontFamily:'monospace',whiteSpace:'pre',lineHeight:'1.4'});say(items[i][2])})}
  const helpers={ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result};
  play(helpers);
  const again=btn('Reset example',()=>{start();root.querySelector('button,input')?.focus({preventScroll:true})},root);
  again.className='again';
 }
 start()
}
