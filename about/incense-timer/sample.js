'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move through a simulated incense session and watch the stick shorten.');range('Elapsed share of one stick',0,100,24,n=>draw(g=>{g.fillStyle='#394954';g.fillRect(0,0,300,160);g.fillStyle='#bc9860';g.fillRect(147,30+n,6,108-n);g.fillRect(116,139,68,5);if(n<100){dot(g,150,30+n,5,'#ffbf68');g.strokeStyle='#e7e8dd';g.beginPath();g.moveTo(150,25+n);g.bezierCurveTo(122,10+n,173,10,145,0);g.stroke()}}))
});
