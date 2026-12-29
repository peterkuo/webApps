'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Aim for three seconds without seeing a running display.');let t=0;paint('Target · 3.000 s');btn('Start blind round',b=>{if(!t){t=performance.now();paint('Count silently',{background:'#102825',color:'white'});b.textContent='Stop';say('')}else{let d=(performance.now()-t)/1000;t=0;b.textContent='Start blind round';paint(d.toFixed(3)+' seconds');say(Math.abs(d-3).toFixed(3)+' s '+(d<3?'early':'late'))}})
});
