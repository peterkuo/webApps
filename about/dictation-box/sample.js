'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Practise a spelling check with the sound clues below. No microphone or voice service is used.');paint('A place to borrow books\n“LYE-brer-ee”');let answer='';field('Spell the word','',v=>answer=v);btn('Mark answer',()=>say(answer.toLowerCase().trim()==='library'?'Correct · library':'Add “library” to the next round.'))
});
