'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Select a pin to locate its cable on the overview.',['Pin 1','Pin 2','Pin 3'],i=>{draw(g=>{for(let j=0;j<3;j++){let x=62+j*85;g.strokeRect(x-24,20,48,37);g.fillText(j+1,x,44);g.fillStyle=['#aa3c22','#358460','#305b9f'][j];g.fillRect(x-6,57,12,82);g.fillStyle='#243a34';if(j===i)g.strokeRect(x-31,13,62,132)}});say(['Left · red','Middle · green','Right · blue'][i])})
});
