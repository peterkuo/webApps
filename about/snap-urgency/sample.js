'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Use the shutter that matches the urgency of a sample parking notice.');choose('File the same sample slip under three different deadlines.',['Today','Within 3 days','This week'],(i,v)=>{paint('Parking notice\n'+v,{borderTop:'8px solid '+['#a63823','#d18c17','#38649c'][i]});say('Preview only · no photograph or calendar entry created.')})
});
