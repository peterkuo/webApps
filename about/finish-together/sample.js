'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Dinner is at 7 pm. Rice takes 25 minutes. Change the time needed for the vegetables.');range('Vegetable cooking time',3,35,8,n=>{paint('Rice · 18:35\nVegetables · '+time(1140-n));say('Start '+(n===25?'both at once':(n>25?'the vegetables':'the rice')+' first by '+Math.abs(25-n)+' min')+'.')})
});
