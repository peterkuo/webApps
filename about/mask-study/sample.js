'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Cover a term, recall it, then lift the tape.');const reveal=()=>paint('The largest ocean is the\n'+(open?'Pacific':'▰▰▰▰▰')+' Ocean.');let open=false;reveal();btn('Lift tape',b=>{open=!open;reveal();b.textContent=open?'Cover term':'Lift tape'})
});
