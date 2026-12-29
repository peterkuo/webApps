'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Simulate an overhead camera checking each item after your hands move away.');let n=0;paint('No items logged');for(const [t,ok] of [['Moving item',false],['Sharp receipt',true],['Blurred receipt',false]])btn(t,()=>{if(ok)n++;paint('Accepted · '+n);say(ok?'Receipt '+pad(n)+' added.':t==='Moving item'?'Waiting for 0.4 seconds of stillness.':'Skipped. Please try a sharper view.')})
});
