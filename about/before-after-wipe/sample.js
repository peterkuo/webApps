'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Wipe from the original blue scene to the warmer edit.');range('Original on left (%)',0,100,50,n=>{draw(g=>{for(let i of [0,1]){g.save();if(i){g.beginPath();g.rect(0,0,3*n,160);g.clip()}g.fillStyle=i?'#b4d5de':'#f3c286';g.fillRect(0,0,300,160);dot(g,93,42,24,'#fffdca');hills(g,0,i?'#2b5d63':'#855040');g.restore()}g.strokeStyle='#fff';line(g,3*n,0,3*n,160)});say(n+'% original · '+(100-n)+'% edited')})
});
