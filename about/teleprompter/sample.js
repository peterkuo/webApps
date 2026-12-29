'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Choose the orientation a mirrored teleprompter rig needs. The controls stay upright.',['Normal','Mirror','Flip vertically'],i=>{draw(g=>{g.translate(150,80);g.scale(i===1?-1:1,i===2?-1:1);g.fillText('Welcome to the workshop.',0,5)});say(['Direct view','Left and right reversed','Top and bottom reversed'][i])})
});
