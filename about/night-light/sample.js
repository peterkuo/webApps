'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Set a quiet light beside the bed at 10 pm.',['15 min','45 min','2 hours'],i=>{paint('☾',{fontSize:'3rem',color:'#ffdc91',background:'radial-gradient(#765330,#15141a 64%)'});say('Example switch-off time · '+time(1320+[15,45,120][i]))})
});
