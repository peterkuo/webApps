'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Plot 2 sin(kx) between 0 and 2π.');range('Frequency multiplier',1,5,1,k=>{draw(g=>{g.strokeStyle='#acc4b8';line(g,10,80,290,80);g.strokeStyle='#0b6653';g.beginPath();for(let j=0;j<=280;j++)g.lineTo(j+10,80-62*Math.sin(k*j*Math.PI/140));g.stroke()});say(k+' full cycles · period '+(2*Math.PI/k).toFixed(2)+' radians · amplitude 2')})
});
