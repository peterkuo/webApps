'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Compare three faces at the same time of day.',['Digital','Station','Amber'],i=>{if(i!==1)paint('10:08',{background:'#10171b',color:i?'#ffb15d':'#fff',font:'bold 2.5rem monospace'});else{surface.removeAttribute('style');draw(g=>{for(let j=0;j<12;j++)dot(g,150+65*Math.sin(j*Math.PI/6),80-65*Math.cos(j*Math.PI/6),3,'#174d40');line(g,150,80,193,41);g.lineWidth=5;line(g,150,80,117,59)})}})
});
