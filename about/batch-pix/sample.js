'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Estimate a batch of 100 photos at 3.2 MB each. Choose a hypothetical reduction.');range('Size reduction (%)',0,90,60,n=>{paint('320 MB → '+(320*(100-n)/100).toFixed(1)+' MB');say('Estimated saving · '+(3.2*n).toFixed(1)+' MB. Real results vary by image.')},5)
});
