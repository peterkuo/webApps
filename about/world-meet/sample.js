'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Find a time in London and Taipei on 15 January 2026. London is on GMT that day.');range('London hour',0,23,10,h=>{paint('London  '+time(60*h)+'\nTaipei  '+time(60*h+480)+(h>=16?' · next day':''));say(h>=9&&h<10?'Both local starts fall between 09:00 and 18:00.':'Check whether this falls outside working hours.')})
});
