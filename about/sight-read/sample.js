'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Treble clef. Name the note on the second line from the bottom.');draw(g=>{for(let i=0;i<5;i++)line(g,28,40+i*18,272,40+i*18);dot(g,150,94,8,'#164a42');line(g,157,94,157,40)});for(let t of ['E','G','B'])btn(t,()=>say(t==='G'?'G is correct. The lines rise E, G, B, D, F.':t==='E'?'E is one line below.':'B is one line above.'))
});
