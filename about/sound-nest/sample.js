'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Balance rain against a low hum. This mix preview is silent.');range('Rain level',0,100,65,n=>{draw(g=>{for(let j=0;j<2;j++){g.fillStyle='#244941';g.fillText(j?'Hum':'Rain',42,55+j*60);g.fillStyle='#579681';g.fillRect(80,38+j*60,(j?100-n:n)*2,22)}});say('Rain '+n+'% · Hum '+(100-n)+'%')})
});
