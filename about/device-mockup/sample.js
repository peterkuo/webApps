'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move the light around a framed screen and watch the shadow fall in the opposite direction.');range('Light direction',0,360,45,n=>{draw(g=>{g.shadowColor='#141d2388';g.shadowBlur=16;g.shadowOffsetX=-25*Math.cos(n*Math.PI/180);g.shadowOffsetY=25*Math.sin(n*Math.PI/180);g.fillStyle='#28383c';g.fillRect(54,25,192,110);g.shadowColor='transparent';g.fillStyle='#d4ece2';g.fillRect(62,33,176,94);g.fillStyle='#19423f';g.fillText('App preview',150,86)});say(n+'°')},15)
});
