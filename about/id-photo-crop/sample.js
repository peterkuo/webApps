'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move the sample portrait until the eye markers line up with the guide. These positions are illustrative.');range('Vertical position',-25,25,15,n=>{draw(g=>{g.strokeRect(91,4,118,152);dot(g,150,70+n,40,'#d3aa88');for(let x of [136,164])dot(g,x,66+n,3,'#28231c');g.setLineDash([5,4]);line(g,64,66,236,66)});say(n===0?'Aligned with the sample guide.':n>0?'Move up '+n+' units.':'Move down '+Math.abs(n)+' units.')})
});
