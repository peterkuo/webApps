'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Adjust the opacity of the drawing reference over the paper.');range('Reference opacity',0,100,45,n=>{draw(g=>{g.globalAlpha=n/100;hills(g);g.globalAlpha=1;g.strokeStyle='#393336';g.beginPath();g.moveTo(4,148);g.lineTo(59,67);g.lineTo(95,105);g.lineTo(166,26);g.stroke()});say(n+'% · the pencil outline stays visible.')})
});
