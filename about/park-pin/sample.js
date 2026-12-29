'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Choose a floor to update the location card.',['B1','B2','B3','B4'],(i,v)=>{paint(v+'   /   C17\nGreen pillar · West lift',{borderLeft:'12px solid #177355'});say('No GPS needed for this practice card.')})
});
