'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Choose how much drawing you did today. Mark the last square of the week.');range('Today’s shade',1,5,3,n=>{draw(g=>{[2,4,0,3,1,5,n].forEach((x,i)=>{g.fillStyle=['#e0e4dd','#bfd7c7','#8bb8a3','#578876','#326552','#154536'][x];g.fillRect(14+i*40,58,33,33);g.fillStyle='#253d38';g.fillText('MTWTFSS'[i],30+i*40,116)})});say('Sunday · '+n+' of 5')})
});
