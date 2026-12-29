'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Cover the two places a name appears in this sample chat.');let mask=[false,false];const show=()=>{paint((mask[0]?'████':'Morgan')+'    •   10:30\nSee you by the fountain.\nReply to '+(mask[1]?'████':'Morgan'));say(mask.every(Boolean)?'Both occurrences covered in the preview.':'Check the header and the quoted reply.')};show();['Header','Reply'].forEach((t,i)=>btn(t,b=>{mask[i]=!mask[i];b.setAttribute('aria-pressed',String(mask[i]));show()}))
});
