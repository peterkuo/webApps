'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Compare a 215,400-byte image against different decimal upload limits.');range('Limit in KB',100,500,200,n=>{paint((n*1000).toLocaleString('en-US')+' bytes allowed');say(n*1000>=215400?'Fits at the present size.':'Reduce the file by at least '+(215400-n*1000).toLocaleString('en-US')+' bytes.')},10)
});
