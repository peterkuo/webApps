'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('There are 100 chips in the pot before your call. Assume no further bets and that only a flush wins.');range('Chips to call',5,60,25,n=>{const cost=n/(100+n);paint((100*cost).toFixed(1)+'% needed\n19.6% chance of a spade');say(9/46>=cost?'Nine outs are enough at this price under those assumptions.':'The price exceeds 9 in 46. Recheck which outs really win.')})
});
