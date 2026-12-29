'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Fold a paper strip. How far must the side panels turn to stand upright?');range('Fold angle',0,90,48,a=>{let x=78*Math.cos(a*Math.PI/180),y=78*Math.sin(a*Math.PI/180);draw(g=>{g.lineWidth=6;line(g,90-x,118-y,90,118);line(g,90,118,210,118);line(g,210,118,210+x,118-y);dot(g,90,118,5,'#b6501b');dot(g,210,118,5,'#b6501b')});say(a+'° · '+(a===90?'Both sides are upright.':a===0?'Flat sheet':'Side view of two hinges'))})
});
