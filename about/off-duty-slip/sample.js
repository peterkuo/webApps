'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Stamp a sample receipt for something that can wait. Use a fictional task.');let task='';field('One small task','Fold the laundry',v=>{task=v;paint('Draft · '+v);say('')},36);btn('Stamp receipt',()=>{paint('OFF DUTY\n'+task+'\n✓  Done for today');say('This practice slip disappears when you leave.')})
});
