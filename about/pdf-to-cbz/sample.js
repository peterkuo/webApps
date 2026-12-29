'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Compare the reading order for three scanned pages.',['Alphabetical','Natural numbers','Add cover'],i=>{let a=['1.png','10.png','2.png'];if(i)a.sort((x,y)=>parseInt(x)-parseInt(y));if(i===2)a.unshift('000_cover.png');paint(a.join('\n'));say(a.length+' images · preview order only')})
});
