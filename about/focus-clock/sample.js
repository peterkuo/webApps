'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Scrub through one 25-minute focus block and its five-minute break.');range('Minutes elapsed',0,30,10,n=>{let r=n<25?25-n:30-n;draw(g=>{g.lineWidth=12;g.strokeStyle='#d7e4dc';g.beginPath();g.arc(150,80,62,0,Math.PI*2);g.stroke();g.strokeStyle='#146858';g.beginPath();g.arc(150,80,62,-Math.PI/2,Math.PI*(r/30-.5));g.stroke();g.fillText(r+' min',150,86)});say(n===30?'Cycle complete':n<25?'Focus time remaining':'Break time remaining')})
});
