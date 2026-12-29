'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move from early mist through sunset to night.');range('Sky palette',0,100,60,n=>{paint('Taipei  ·  '+(n<35?'Morning':n<72?'Golden hour':'Blue hour'),{background:'linear-gradient(hsl('+(201+n*.29)+' 42% '+(76-n*.46)+'%),hsl('+(52-n*.32)+' 79% 78%))',color:'#101e2c',textShadow:'0 0 8px white'});say('Colour study '+n+' / 100')})
});
