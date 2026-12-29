'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Create a child node under Materials, then collapse the branch.');let on=true,word='Paper';const render=()=>paint('Workshop\n└ Materials '+(on?'\n      └ '+(word||'…'):'(1)'));field('Child node',word,v=>{word=v;render()},20);btn('Fold branch',b=>{on=!on;render();b.textContent=on?'Fold branch':'Expand branch'})
});
