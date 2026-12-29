'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Change the gutter between four sample photographs.');range('Gap in pixels',0,20,6,n=>{draw(g=>{for(let j=0;j<4;j++){g.fillStyle=['#749993','#b17b61','#c4bf9c','#436b85'][j];g.fillRect(22+(j%2)*(128+n/2),5+Math.floor(j/2)*(75+n/2),128-n/2,75-n/2)}});say(n+' px between tiles')})
});
