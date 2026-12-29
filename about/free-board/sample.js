'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Slide the second sticky note. The arrow follows the box.');range('Position',25,135,90,y=>draw(g=>{g.fillStyle='#fae6a7';g.fillRect(10,60,95,39);g.fillStyle='#b6dfd5';g.fillRect(198,y-18,94,36);g.fillStyle='#145240';g.fillText('Idea',57,85);g.fillText('Prototype',245,y+5);line(g,105,79,198,y);g.translate(198,y);g.rotate(Math.atan2(y-79,93));line(g,-9,-6,0,0);line(g,0,0,-9,6)}))
});
