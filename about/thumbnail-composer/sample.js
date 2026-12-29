'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Move the last word out from under the duration badge.',['Bottom right','Top left'],i=>{draw(g=>{g.fillStyle='#193548';g.fillRect(0,0,300,160);g.fillStyle='white';g.font='bold 21px system-ui';g.fillText('GROW HERBS',i?93:215,i?42:139);g.fillStyle='#000';g.fillRect(226,115,70,39);g.fillStyle='white';g.fillText('12:34',261,141)});say(i?'All letters visible.':'The time badge hides part of the title.')})
});
