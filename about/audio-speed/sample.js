'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Change the speed of a 12-second practice loop without shifting pitch. Silent duration preview.');range('Playback speed',50,150,75,n=>{paint((n/100).toFixed(2)+'×  ·  '+(1200/n).toFixed(1)+' seconds');say('Pitch adjustment · 0 semitones')},5)
});
