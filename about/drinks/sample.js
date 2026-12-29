'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Tilt a simulated glass without using the device sensors.');range('Glass angle',0,70,15,n=>{draw(g=>{g.translate(150,73);g.rotate(n*Math.PI/180);g.strokeRect(-53,-61,106,126);g.beginPath();g.rect(-53,-61,106,126);g.clip();g.rotate(-n*Math.PI/180);g.fillStyle='#b5783c';g.fillRect(-100,Math.max(-20,53*Math.sin(n*Math.PI/180)-61*Math.cos(n*Math.PI/180)),200,140)});say(n+'° · the liquid surface stays level.')})
});
