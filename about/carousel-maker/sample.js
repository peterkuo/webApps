'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move the headline until it clears the cut between the slides.');range('Title position',52,248,150,x=>{draw(g=>{g.fillStyle='#cedfd4';g.fillRect(10,10,280,140);g.fillStyle='#244b40';g.fillText('STUDIO',x,82);g.strokeStyle='#ae3721';g.setLineDash([4,5]);line(g,150,10,150,150)});say(Math.abs(x-150)<38?'Too close to the join.':'Title fits on one panel.')})
});
