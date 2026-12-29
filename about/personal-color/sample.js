'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Compare four swatches around the same neutral centre. Notice how your perception of the centre changes.',['Spring','Summer','Autumn','Winter'],i=>{draw(g=>{g.fillStyle=['#ffd585','#afc3d5','#a75525','#273266'][i];g.fillRect(0,0,300,160);dot(g,150,80,40,'#cbc5bb')});say('Centre colour · #CBC5BB throughout')})
});
