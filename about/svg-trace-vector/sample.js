'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Change the curve handles and watch the vector outline smooth out.');range('Handle length',0,110,56,n=>{draw(g=>{g.strokeStyle='#a05431';line(g,39,120,39+n,20);line(g,261,120,261-n,20);dot(g,39+n,20,5,'#a05431');dot(g,261-n,20,5,'#a05431');g.strokeStyle='#0e5549';g.lineWidth=4;g.beginPath();g.moveTo(39,120);g.bezierCurveTo(39+n,20,261-n,20,261,120);g.stroke()});say('SVG curve · M39 120 C'+(39+n)+' 20 '+(261-n)+' 20 261 120')})
});
