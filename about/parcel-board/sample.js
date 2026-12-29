'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Choose a shelf to update a sample pickup notice.');choose('Assign two packages for unit 4B. Only the unit, shelf and count appear on the notice.',['A','B','Chilled'],(i,t)=>{paint('4B  ·  '+t+'  ·  2 parcels');say('No shipping label or recipient name in this view.')})
});
