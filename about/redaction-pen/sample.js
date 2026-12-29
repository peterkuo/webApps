'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Compare three covers over a fictional username. No image file is edited here.');choose('Choose a cover for the fictional username.', ['Uncovered','Highlighter','Solid block'],i=>{draw(g=>{g.fillText('Account · AVA-42',150,82);g.fillStyle=['transparent','#1117','#111'][i];g.fillRect(144,57,94,38)});say(['Review the full field.','Some text is still visible.','Check all edges before exporting from the actual app.'][i])})
});
