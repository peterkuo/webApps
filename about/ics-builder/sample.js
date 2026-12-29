'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Set a reading group meeting for 18:30. See what an attendee would import.');range('Meeting length in minutes',15,120,45,n=>{paint('Reading group · Library\n18:30 – '+time(1110+n));say('Calendar duration · PT'+n+'M')},15)
});
