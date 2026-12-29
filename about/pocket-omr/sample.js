'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Mark a three-question strip against the key A · C · B.');let k=0,answers=[];paint('Question 1');for(let v of ['A','B','C','D'])btn(v,()=>{if(k===3){answers=[];k=0}answers.push(v);k++;paint(answers.join('   ')+'   _'.repeat(3-k));say(k===3?answers.filter((x,j)=>x==='ACB'[j]).length+' / 3 correct · choose a mark to start another strip.':'Next · question '+(k+1))})
});
