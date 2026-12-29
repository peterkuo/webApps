'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Arrive by 08:40. Allow 25 minutes to prepare and ten for delays.');range('Travel minutes',5,90,35,n=>paint('Get ready · '+time(485-n)+'\nLeave · '+time(510-n)+'\nArrive by · 08:40'),5)
});
