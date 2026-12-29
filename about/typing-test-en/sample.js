'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Type the order reference exactly as shown.');paint('Order AK-402');field('Your practice entry','',v=>{let target='Order AK-402',k=0;while(k<v.length&&v[k]===target[k])k++;say(v===target?'Reference matched.':k<v.length?'Check character '+(k+1):k+' of '+target.length+' correct')},12)
});
