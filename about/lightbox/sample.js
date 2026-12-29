'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Adjust the size of a tracing guide, then lock it in place.');let slider=range('Outline size',25,70,44,r=>draw(g=>{g.beginPath();g.ellipse(150,80,r,r*.68,0,0,7);g.stroke();line(g,150-r,80,150+r,80);line(g,150,80-r*.68,150,80+r*.68)}));btn('Lock outline',b=>{slider.disabled=!slider.disabled;b.textContent=slider.disabled?'Unlock outline':'Lock outline';say(slider.disabled?'Position locked':'Adjust the outline again')})
});
