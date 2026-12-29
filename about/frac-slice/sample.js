'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Make the lower strip equal to one half.');range('Sixths shaded',0,6,2,n=>{draw(g=>{for(let j=0;j<2;j++){let k=j?6:2;for(let i=0;i<k;i++){g.fillStyle=i<(j?n:1)?'#2a7665':'#dee6e1';g.fillRect(24+i*252/k,23+65*j,252/k-2,48)}}});say(n+'/6 '+(n===3?'=':n<3?'<':'>')+' 1/2')})
});
