'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('A rehearsal clip is now at 12 seconds. Which moment would the delayed view show?');choose('Select the delay for a rehearsal now at 00:12.',['3 seconds','5 seconds','10 seconds'],i=>{paint(['00:09 · Turn back','00:07 · Back view','00:02 · Get ready'][i]);say('Time diagram only · no camera is active.')})
});
