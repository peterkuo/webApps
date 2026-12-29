'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Try up to three initials at icon sizes.');field('Letters','TN',x=>{let t=x.toUpperCase().slice(0,3);draw(g=>{for(const [i,w] of [16,32,64,96].entries()){let c=[24,69,135,237][i];g.fillStyle='#16483e';g.fillRect(c-w/2,68-w/2,w,w);g.fillStyle='white';g.font='bold '+w/(Math.max(1,t.length)*.95+1)+'px system-ui';g.fillText(t,c,69+w*.16/Math.max(1,t.length),w*.92);g.font='14px system-ui';g.fillStyle='#192d29';g.fillText(w,c,142)}})},3)
});
