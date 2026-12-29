'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move the light across the paper to reveal a greeting.');range('Beam position',0,100,10,n=>{draw(g=>{let grad=g.createRadialGradient(n*3,80,3,n*3,80,90);grad.addColorStop(0,'#754018');grad.addColorStop(1,'#fcfbf6');g.fillStyle=grad;g.fillText('I saved you a seat.',150,84)});say('Beam · '+n+'%')})
});
