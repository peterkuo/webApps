'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move the first newsletter task across the board.');let n=0;function show(){paint(['To do','Doing','Done'].map((t,i)=>t+(n===i?'  [ Draft ]':'  —')).join('\n'))}show();for(let d of [-1,1])btn(d<0?'Move left':'Move right',()=>{n=Math.max(0,Math.min(2,n+d));show();say('Draft · '+['waiting','in progress','complete'][n])})
});
