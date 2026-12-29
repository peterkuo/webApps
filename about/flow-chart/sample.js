'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Rename the decision in a two-path diagram.');field('Decision label','Receipt available?',v=>{paint('◇ '+v+'\nYes → Refund   /   No → Review');say('Mermaid preview\nA{'+v.replace(/[^a-zA-Z0-9 ?]/g,'')+'} -->|Yes| B[Refund]\nA -->|No| C[Review]')},30)
});
