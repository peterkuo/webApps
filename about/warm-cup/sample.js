'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Choose a cup, then reveal the note underneath it.');let mug='Cocoa';choose('Select a drink. In the app, hold the cup to warm it.',['Cocoa','Ginger tea','Water'],(i,x)=>{mug=x;paint('☕  '+x);say('')});btn('Lift cup',()=>say(mug+' · I saved you a seat.'))
});
