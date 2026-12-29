'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Choose a connector style between two parts of an architecture sketch.');choose('Route the arrow between the browser and the server.',['Direct','Elbow'],i=>draw(g=>{g.strokeRect(10,18,102,44);g.strokeRect(190,96,100,44);g.fillText('Browser',61,45);g.fillText('Server',240,123);if(i){line(g,112,40,153,40);line(g,153,40,153,118);line(g,153,118,190,118)}else line(g,112,40,190,118);g.translate(190,118);g.rotate(i?0:Math.PI/4);line(g,-9,-6,0,0);line(g,-9,6,0,0)}))
});
