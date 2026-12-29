'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Add a purpose to a fictional document. Leave real personal details out.');field('Purpose','Sample application',v=>draw(g=>{g.strokeRect(14,12,272,135);g.fillText('EXAMPLE DOCUMENT',150,37);for(let j=0;j<4;j++)line(g,52,65+j*18,248,65+j*18);g.translate(150,90);g.rotate(-.36);g.fillStyle='#af3728';g.fillText(v,0,0,255)}),24)
});
