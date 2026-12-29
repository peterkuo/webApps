'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Arrange sample copies on an A4 sheet. This miniature is for layout only.',['Two sides','Four receipts'],i=>{draw(g=>{g.strokeRect(97,4,106,151);for(let j=0;j<(i?4:2);j++){let x=i?104+j%2*48:115,y=18+(i?Math.floor(j/2):j)*66;g.fillStyle='#d3e4da';g.fillRect(x,y,i?43:70,50);g.fillStyle='#164039';g.fillText(i?j+1:j?'Back':'Front',x+(i?21:35),y+31)}});say('Check actual size when printing.')})
});
