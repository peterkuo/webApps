'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Flick for a practice wish. This short draw skips the full 3D motion.');let n=0;paint('Eight faces');btn('Flick the top',()=>{const a=['Spot a small kindness.','Make time for a walk.','Try a fresh idea.','Share a good memory.','Notice the sky.','Save a seat for a friend.','Find a new route.','Take a quiet minute.'];paint(a[Math.floor(Math.random()*a.length)]);say('Spin '+ ++n+' · a greeting for fun')})
});
