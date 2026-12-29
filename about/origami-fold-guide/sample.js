'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Make a diagonal crease and find it again after unfolding.',['Square','Fold','Unfold'],i=>{draw(g=>{g.fillStyle='#b0d9ce';g.beginPath();g.moveTo(85,15);g.lineTo(215,15);g.lineTo(215,145);if(i!==1)g.lineTo(85,145);g.fill();if(i){g.setLineDash(i===2?[4,4]:[]);line(g,85,15,215,145)}});say(['Start with a square.','Bring the lower left corner to the upper right.','The dashed line records the fold.'][i])})
});
