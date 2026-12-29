'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
compare('Export the same two rows. Watch what happens to the comma inside the location.',{'CSV':'Item,Place\nPaper,"Taipei, Taiwan"\nInk,"Dublin, Ireland"','Markdown':'| Item | Place |\n| --- | --- |\n| Paper | Taipei, Taiwan |\n| Ink | Dublin, Ireland |','JSON':'[{"Item":"Paper","Place":"Taipei, Taiwan"},{"Item":"Ink","Place":"Dublin, Ireland"}]'})
});
