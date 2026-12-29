'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('The first capture ends with C and D. The next starts with C and D. Remove the overlap.');range('Lines to trim from the second image',0,3,0,n=>{paint(['A','B','C','D',...['C','D','E','F'].slice(n)].join('   '));say(n===2?'One continuous sequence.':n<2?'A repeated row remains.':'A row has been cut away.')})
});
