'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Recall the answer before flipping. Grade yourself to see a simplified review plan.');paint('What is the capital of Portugal?');let flipped=false;btn('Flip',()=>{flipped=!flipped;paint(flipped?'Lisbon':'What is the capital of Portugal?');say('')});for(let t of ['Again','Remembered'])btn(t,()=>say(!flipped?'Reveal the answer first.':t==='Again'?'Return this card to the practice pile.':'Leave a longer gap before the next review.'))
});
