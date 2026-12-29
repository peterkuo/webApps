'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Ada placed two orders. Ben placed none. Compare the rows returned by each join.',['INNER JOIN','LEFT JOIN'],i=>{paint('Ada   ·   #101\nAda   ·   #102'+(i?'\nBen   ·   NULL':''));say('SELECT name, order_id FROM customers '+(i?'LEFT':'INNER')+' JOIN orders ON customers.id = orders.customer_id')})
});
