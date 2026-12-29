'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Time-window illustration. Slide across a 30-second boundary. No account or secret is used.');range('Elapsed seconds',0,89,25,n=>{paint('Interval '+Math.floor(n/30)+'   ·   '+(30-n%30)+' s left');say('This window covers seconds '+Math.floor(n/30)*30+'–'+(Math.floor(n/30)*30+29)+'.')})
});
