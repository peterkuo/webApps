'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Tap 1 through 9 in order. The timer begins with 1.');let n=1,t;const board=make('div','grid',surface);board.style.gridTemplateColumns='repeat(3,45px)';for(const x of [5,8,2,6,1,7,3,9,4])btn(x,b=>{if(x!==n)return say('Find '+n+' next.');if(n===1)t=performance.now();b.className='on';b.disabled=true;say(++n===10?'Finished in '+((performance.now()-t)/1000).toFixed(2)+' s':'Next · '+n)},board)
});
