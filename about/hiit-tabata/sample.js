'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Step through a 10-second preparation, 20 seconds of work and 10 seconds of rest.');range('Time from start',0,39,7,n=>{let i=n<10?0:n<30?1:2;paint(['Get ready','Work','Rest'][i]+' · '+([10,30,40][i]-n)+' s',{background:['#ffcf69','#9b2823','#15644f'][i],color:i?'white':'#241803',fontSize:'1.75rem'})})
});
