'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Apply a percentage discount to an $80 jacket.');range('Discount',0,60,15,n=>{paint('$80 − '+n+'% = $'+(80*(1-n/100)).toFixed(2));say('You save $'+(80*n/100).toFixed(2))},5)
});
