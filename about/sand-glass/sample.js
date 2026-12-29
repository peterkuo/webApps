'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Compare the amount of sand above and below the neck.');let drawGlass=n=>draw(g=>{for(let j=0;j<2;j++){g.save();g.translate(150,80);g.scale(1,j?1:-1);g.beginPath();g.moveTo(0,0);g.lineTo(-54,66);g.lineTo(54,66);g.closePath();g.stroke();g.clip();let h=66*(1-Math.sqrt(1-(j?n:100-n)/100));g.fillStyle='#bd8941';g.fillRect(-60,66-h,120,h);g.restore()}});let f=range('Sand transferred',0,100,30,drawGlass);btn('Turn over',()=>{f.value=100-Number(f.value);f.oninput();say('The two chambers have exchanged places.')})
});
