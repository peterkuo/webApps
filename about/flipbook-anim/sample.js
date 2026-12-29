'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Scrub a bouncing ball frame by frame. Pale dots show its neighbours.');range('Frame',1,12,4,n=>{draw(g=>{line(g,12,140,288,140);for(const k of [n-1,n+1,n])if(k>0&&k<13){const x=(k-1)/11;dot(g,25+250*x,128-405*x*(1-x),11,k===n?'#bd5224':'#ddc9b8')}});say('Frame '+n+' of 12')})
});
