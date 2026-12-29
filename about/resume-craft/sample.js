'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Choose which section a reviewer sees first.',['Projects first','Experience first','Education first'],i=>{let a=['Projects','Experience','Education'];paint('Alex · Design\n'+[...a.slice(i),...a.slice(0,i)].map((x,j)=>(j+1)+'   '+x).join('\n'));say('Try this order against the requirements in the vacancy.')})
});
