'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Preview the cuts through a panorama. Keep the sun away from the seam.',['Two panels','Three panels'],i=>draw(g=>{dot(g,122,36,18,'#e9a638');hills(g);g.lineWidth=4;g.strokeStyle='#fff';for(let k=1;k<i+2;k++)line(g,k*300/(i+2),0,k*300/(i+2),160)}))
});
