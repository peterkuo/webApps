'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Preview a short Markdown heading. This example treats the rest of the line as plain text.');field('Heading','# Field notes',t=>{let m=t.match(/^(#{1,3}) (.*)$/);paint(m?m[2]:t,{fontSize:m?[0,1.8,1.5,1.2][m[1].length]+'rem':'1rem',fontWeight:m?'700':'400'});say(m?'Heading level '+m[1].length:'Paragraph · try # followed by a space.')})
});
