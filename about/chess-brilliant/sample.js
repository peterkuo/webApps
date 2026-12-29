'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
quiz('A bishop is offered beside your king. What should you calculate first?','A free bishop?',{'Take immediately':'What checks could your opponent play after the capture?','Check forcing replies':'Good. Trace checks and captures, then compare declining the sacrifice.','Ignore king safety':'Count escape squares before you choose a reply.'})
});
