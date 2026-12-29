'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Trace two rhythms over one cycle. Both hands meet at the top. Silent diagram.',['3 against 2','4 against 3','5 against 4'],n=>{draw(g=>{for(let j=0;j<2;j++){const r=j?39:65,k=n+3-j;g.beginPath();g.arc(150,80,r,0,7);g.stroke();for(let a=0;a<k;a++)dot(g,150+r*Math.sin(a*2*Math.PI/k),80-r*Math.cos(a*2*Math.PI/k),6,j?'#b85819':'#0d5b52')}});say((n+3)*(n+2)+' equal divisions in the shared cycle.')})
});
