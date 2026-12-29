'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('A reference card spans 180 pixels. The part beside it spans 124. Pick the actual card width.');choose('Which reference card is beside the part?',['90 mm','85.6 mm','88.9 mm'],(i,x)=>{const width=[90,85.6,88.9][i];paint((width*124/180).toFixed(1)+' mm estimated');say(x+' × 124 px ÷ 180 px · flat example with no perspective distortion')})
});
