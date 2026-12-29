'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Inspect a simulated indicator over four seconds.',['Single pulse','Double pulse','Steady'],i=>{draw(g=>{g.beginPath();let last=110;g.moveTo(20,last);for(let x=0;x<=260;x++){let y=i===2||x%130<20||(i===1&&x%130>=40&&x%130<60)?35:110;g.lineTo(20+x,last);g.lineTo(20+x,y);last=y}g.stroke();g.fillText('0 s',25,140);g.fillText('4 s',273,140)});say('Compare the gaps between the high sections.')})
});
