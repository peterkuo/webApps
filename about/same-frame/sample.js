'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Line the two mountain ridges up as you would in the viewfinder.');range('Camera position',-45,45,24,x=>{draw(g=>{hills(g,x,'#2e6c60');g.globalAlpha=.45;hills(g,0,'#ec9f35')});say(x===0?'Aligned. Take the second photo.':x>0?'Move the green ridge left.':'Move the green ridge right.')})
});
