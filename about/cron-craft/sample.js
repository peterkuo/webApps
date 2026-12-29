'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
compare('Compare three five-field schedules in the selected local time.',{'0 9 * * 1-5':'09:00 every Monday through Friday.','0 9 15 * 1':'09:00 on Mondays and on the 15th of each month.','0 0 31 2 *':'No match. February has no 31st day.'})
});
