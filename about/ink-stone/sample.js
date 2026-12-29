'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Add water and grind the ink. Each pass darkens the pool.');let n=0;const pool=()=>draw(g=>{g.fillStyle='#434f55';g.fillRect(55,5,190,150);dot(g,150,80,63,'hsl(205 15% '+(85-n*9)+'%)');g.strokeStyle='#8296a0';g.beginPath();g.arc(150,80,48,n,n+3);g.stroke()});pool();btn('Grind',()=>{n=Math.min(9,n+1);pool();say(n===9?'Full black':'Pass '+n)});btn('Add water',()=>{n=Math.max(0,n-2);pool();say('Water added · depth '+n)})
});
