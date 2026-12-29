'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Set the level of location detail in a fictional maintenance report.');choose('Preview the report before sharing.',['Include location','Hide coordinates'],i=>{paint('Loose tile · East entrance\n'+(i?'Coordinates hidden':'Illustrative point · 00.000, 00.000'));say('Photo annotation and report text should identify the same tile.')})
});
