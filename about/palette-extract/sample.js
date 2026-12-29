'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Select a sampled colour for the accent in a style sheet.',['Harbour','Clay','Mist'],i=>{let c=['#235258','#b65736','#cfdfd9'][i];paint(c,{background:c,color:i===2?'#142c28':'white'});say('--accent: '+c+';')})
});
