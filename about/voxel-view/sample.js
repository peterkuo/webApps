'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Add cubes to the left stack. Look at the plan and elevation.');range('Height in cubes',1,5,2,n=>{draw(g=>{g.fillText('Top',65,24);g.fillText('Front',217,24);for(let x of [35,67,190,222]){let count=x===190?n:1;for(let j=0;j<count;j++)g.fillRect(x,128-j*22,26,20)}});say('Total · '+(1+n)+' cubes. The footprint stays two squares wide.')})
});
