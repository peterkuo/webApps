'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Start, then mark two laps without stopping the clock.');let start=0,last=0,n=0;paint('0.00 s');btn('Start run',b=>{start=last=performance.now();b.disabled=true;say('Running');every(()=>paint(((performance.now()-start)/1000).toFixed(2)+' s'),75)});btn('Lap',()=>{if(!start)return say('Start the run first.');let now=performance.now();say('Lap '+ ++n+' · '+((now-last)/1000).toFixed(2)+' s');last=now})
});
