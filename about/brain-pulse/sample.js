'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Respond to the centre arrow only. This practice item has no timed score.');paint('←  ←  →  ←  ←');for(const [n,x]of ['Left','Right'].entries())btn(x,()=>say(n?'Right. You followed the middle arrow.':'The arrows on either side point left. Check the centre.'))
});
