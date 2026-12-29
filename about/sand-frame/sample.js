'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Change the sand colour without moving the ridge.',['Amber','Moss','Dusk'],i=>draw(g=>{for(let j=0;j<4;j++){g.beginPath();g.moveTo(0,160);for(let x=0;x<=300;x+=2)g.lineTo(x,75+13*j+17*Math.sin(x/39)+11*Math.sin(x/15));g.lineTo(300,160);g.fillStyle='hsl('+[36,156,250][i]+' 34% '+(70-j*14)+'%)';g.fill()}}))
});
