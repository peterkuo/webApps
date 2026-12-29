'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Estimate how many centimetres are in a yard. Lock in your guess to see the error.');let n=80;range('Your estimate in cm',40,140,n,v=>{n=v;paint(v+' cm');say('')});btn('Lock guess',()=>{let d=Math.abs(n-91.44)/91.44;say('1 yard = 91.44 cm · error '+(100*d).toFixed(1)+'%'+(d<=.02?' · +30 points':''))})
});
