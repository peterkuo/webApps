'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Stack a full scene followed by two caption strips.');range('Height retained from each later frame (%)',12,45,20,n=>{draw(g=>{g.fillStyle='#345653';g.fillRect(30,8,240,71);g.fillStyle='#fff';g.fillText('Ready?',150,68);for(let j=0;j<2;j++){const y=82+j*(n*.75+2);g.fillStyle='#193533';g.fillRect(30,y,240,n*.75);g.font='bold '+Math.min(13,n*.64)+'px system-ui';g.fillStyle='white';g.fillText(j?'It starts now.':'Nearly.',150,y+n*.57)}});say('Two strips · '+n+'% each')})
});
