'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
quiz('White has just wedged between two black stones. What changes if Black answers locally?','●   ○   ●',{'Connect immediately':'The central point is occupied. Look around the wedge for a route to connect.','Read both sides':'Yes. Follow each cut and see which group can run towards friendly stones.','Ignore the rest':'Check nearby groups first. Their strength changes the value of a local fight.'})
});
