'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Choose a handful and roll. This sample draws faces without simulating collisions.');let roll=0;for(const n of [1,2,3,6])btn('Roll '+n,()=>{let a=Array.from({length:n},()=>Math.floor(Math.random()*6));paint(a.map(i=>'⚀⚁⚂⚃⚄⚅'[i]).join(' '),{fontSize:'2rem'});say('Roll '+ ++roll+' · Total '+a.reduce((s,v)=>s+v+1,0))})
});
