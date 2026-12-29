'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Compare a slanted sheet with the flattened outline.',['Camera view','Four corners','Flattened'],i=>draw(g=>{const points=i===2?[[64,20],[236,20],[236,140],[64,140]]:[[72,23],[252,9],[216,146],[38,125]];g.beginPath();points.forEach(v=>g.lineTo(...v));g.closePath();g.stroke();for(let j=1;j<=4;j++){const t=j/6;let v=[0,1].map((k)=>points[k].map((a,d)=>a*(1-t)+points[3-k][d]*t));line(g,...v[0],...v[1])}if(i===1)for(const v of points)dot(g,...v,6,'#ba4529')}))
});
