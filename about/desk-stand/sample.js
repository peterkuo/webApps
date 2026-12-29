'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Fold a sample name tent. Why does one panel start upside down?');choose('Compare the flat page and the view from one seat.',['Print layout','Folded sign'],i=>draw(g=>{g.strokeRect(52,i?40:6,196,i?80:148);g.fillText('WELCOME',150,i?86:122);if(!i){g.setLineDash([5,5]);line(g,52,80,248,80);g.translate(150,42);g.rotate(Math.PI);g.fillText('WELCOME',0,0)}}))
});
