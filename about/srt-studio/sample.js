'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('The subtitle begins at 12 seconds. Bring it half a second earlier.');range('Shift in milliseconds',-1000,1000,0,n=>{paint('00:00:'+(12+n/1000).toFixed(3).replace('.',',')+' → 00:00:'+(14+n/1000).toFixed(3).replace('.',','));say(n===-500?'Correct. Both cues moved 500 ms earlier.':n+' ms · duration 2 seconds')},100)
});
