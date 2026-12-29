'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Previous reading 1,248.3 units. Change this month’s reading at an illustrative NT$5 per unit.');range('Current reading',1248.3,1448.3,1368.3,n=>{let u=Math.round((n-1248.3)*10)/10;paint(n.toFixed(1)+' − 1,248.3 = '+u.toFixed(1));say('Example charge · NT$'+(u*5).toFixed(2))},.1)
});
