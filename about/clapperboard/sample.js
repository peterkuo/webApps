'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Slate a rehearsal take. This quiet sample logs the moment without a flash.');let n=1;paint('SCENE 04   /   TAKE 01');btn('Mark take',()=>{const t=new Date();paint('SCENE 04   /   TAKE '+pad(n++));say('Clap logged · '+t.toLocaleTimeString('en-GB')+'.'+String(t.getMilliseconds()).padStart(3,'0'))})
});
