'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Switch the inspection patch manually. This tests only the small rectangle below.',['White','Black','Red','Green','Blue','Dark grey'],(i,x)=>{paint(' ',{background:['white','black','#f00','#0f0','#00f','#0d0d0d'][i],border:'1px solid #768079'});say(x+' patch · use the full app to check the entire screen.')})
});
