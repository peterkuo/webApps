'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Measure from the right-hand baseline. Try making a 120° angle.');range('Move the ray',0,180,60,n=>{draw(g=>{g.beginPath();g.arc(150,142,128,Math.PI,Math.PI*2);g.stroke();for(let k=0;k<=180;k+=10){let a=k*Math.PI/180;line(g,150+115*Math.cos(a),142-115*Math.sin(a),150+128*Math.cos(a),142-128*Math.sin(a))}line(g,150,142,278,142);g.strokeStyle='#bf5011';g.lineWidth=4;line(g,150,142,150+127*Math.cos(n*Math.PI/180),142-127*Math.sin(n*Math.PI/180))});say(n+'° · '+(n===120?'Exactly right.':n<120?'Open it further.':'Bring it back.'))},5)
});
