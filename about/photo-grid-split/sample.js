'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Preview the cut lines on one landscape.',['3 × 3 grid','2 slices','4 slices'],i=>{draw(g=>{hills(g);g.strokeStyle='white';g.lineWidth=3;let n=[3,2,4][i];for(let j=1;j<n;j++){line(g,j*300/n,0,j*300/n,160);if(!i)line(g,0,j*160/n,300,j*160/n)}});say([9,2,4][i]+' files in the full export')})
});
