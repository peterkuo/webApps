'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Keep the equation balanced while solving for x.',['2x + 3 = 11','Remove 3 each','Halve both sides'],i=>{paint(['▣ ▣ + ●●●   =   11','▣ ▣   =   8','▣   =   4'][i]);say(['One block represents x.','Two blocks now weigh eight units.','Check · 2 × 4 + 3 = 11'][i])})
});
