'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Simulated speech peaks at −32 dB. Find a threshold that records speech but skips the −48 dB background.');range('Threshold in dB',-60,-10,-25,n=>{paint(n+' dB');say(n<=-48?'Background triggers a take.':n<-32?'Speech triggers a take. Background stays quiet.':'Speech may miss this threshold.')})
});
