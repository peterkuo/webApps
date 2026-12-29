'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move the exhibition date either side of today.');range('Days from today',-30,30,14,n=>{let d=new Date();d.setDate(d.getDate()+n);paint(d.toLocaleDateString('en-GB',{day:'numeric',month:'long'})+'\n'+(n===0?'Today':Math.abs(n)+' day'+(Math.abs(n)===1?'':'s')+(n<0?' ago':' to go')))})
});
