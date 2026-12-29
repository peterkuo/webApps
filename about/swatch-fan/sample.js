'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Compare the foreground against each colour chip.',['Pine','Sand','Clay','Slate'],i=>{let c=['#124a41','#f6dea7','#a33924','#384e5a'][i];paint('Sample type\n'+c.toUpperCase(),{background:c,color:i===1?'#202a26':'white'});say('RGB · '+[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)).join(', '))})
});
