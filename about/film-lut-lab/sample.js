'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Preview the same landscape with three illustrative colour treatments.',['Daylight','Warm print','Silver'],i=>{draw(g=>{g.fillStyle='#75b6db';g.fillRect(0,0,300,160);dot(g,224,35,20,'#ffe881');hills(g);hills(g,-40,'#254444')});surface.firstChild.style.filter=['none','sepia(.54) saturate(1.6)','grayscale(1) contrast(1.15)'][i];say('Colour preview only. Open the app for the film presets and LUT export.')})
});
