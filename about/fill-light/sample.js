'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Compare warm and cool fill at the same display brightness.');range('Warm to cool',0,100,38,x=>{paint('',{background:'linear-gradient(90deg,rgb('+(255-x*.55)+','+(205+x*.3)+','+(143+1.12*x)+') 50%, #fff 50%)'});say('Left panel · '+(x<40?'warm':x>60?'cool':'near neutral')+' tint. Right panel · white reference.')})
});
