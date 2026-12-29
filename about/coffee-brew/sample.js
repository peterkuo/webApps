'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Scale a brew at one part coffee to sixteen parts water.');range('Coffee in grams',10,40,15,n=>{paint(n+' g coffee  →  '+n*16+' g water');say('If you use '+n*3+' g for the bloom, '+n*13+' g remains to pour.')})
});
