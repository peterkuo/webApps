'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Move a threshold over five tones. Keep the dark ink without picking up paper texture.');range('Threshold',0,255,120,n=>{draw(g=>{[20,60,110,205,240].forEach((v,i)=>{g.fillStyle='rgb('+[v,v,v].join(',')+')';g.fillRect(10+56*i,10,52,60);g.fillStyle=v<n?'black':'white';g.fillRect(10+56*i,82,52,60)})});say('Top · source tones. Bottom · '+[20,60,110,205,240].filter(x=>x<n).length+' tones kept as ink.')})
});
