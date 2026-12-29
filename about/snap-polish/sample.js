'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Build a support image in two passes. All names here are fictional.',['Original','Cover name','Add step'],i=>{draw(g=>{g.fillText('Workspace',150,30);g.fillText('User · River',150,66);if(i){g.fillStyle='#111';g.fillRect(91,45,118,28)}g.fillStyle='#166051';g.fillRect(95,94,110,38);g.fillStyle='white';g.fillText('Settings',150,119);if(i===2){g.strokeStyle='#bf3a21';g.strokeRect(88,87,124,52);dot(g,67,113,14,'#bf3a21');g.fillStyle='white';g.fillText('1',67,119)}})})
});
