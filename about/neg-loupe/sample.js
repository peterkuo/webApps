'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Compare a negative with a simple colour inversion. Real film needs additional base correction.',['Negative','Positive','Monochrome'],i=>{draw(g=>{g.fillStyle='#a3ceed';g.fillRect(0,0,300,160);dot(g,235,36,22,'#fff39e');hills(g)});surface.firstChild.style.filter=['invert(1)','none','grayscale(1)'][i];say(['Light and dark reversed','Positive image','Brightness only'][i])})
});
