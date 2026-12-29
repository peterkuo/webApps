'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
quiz('Silent practice. A yellow clue means the pitch is present but misplaced. Where should it go next?','Guess 3 · yellow',{'Keep it in slot 3':'Only a green clue fixes the position.','Try another slot':'Correct. Keep the pitch in your next guess and move it to a different position.','Remove the pitch':'That would throw away a useful clue.'})
});
