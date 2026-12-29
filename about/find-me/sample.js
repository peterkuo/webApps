'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Turn to face a meeting point due east. The arrow shows where it is relative to you.');range('Your heading in degrees',0,360,45,n=>{draw(g=>{g.translate(150,80);g.beginPath();g.arc(0,0,68,0,7);g.stroke();g.rotate((90-n)*Math.PI/180);g.fillStyle='#ba5015';g.beginPath();g.moveTo(0,-54);g.lineTo(20,34);g.lineTo(0,17);g.lineTo(-20,34);g.fill()});say(n+'° · '+(n===90?'Facing the meeting point.':'Turn '+(Math.abs(90-n)>180?360-Math.abs(90-n):Math.abs(90-n))+'° '+(((450-n)%360)<180?'right':'left')+'.'))},5)
});
