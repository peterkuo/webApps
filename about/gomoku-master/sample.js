'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
chess('Build a four-three. Black stones are filled circles. The boxed point is the candidate.',[['Find the point','· · · · · ·\n· · · ● · ·\n● ● ● □ · ·\n· · · ● · ·\n· · · · · ·','The left edge of the board closes the first end.'],['Play Black','· · · · · ·\n· · · ● · ·\n● ● ● ● · ·\n· · · ● · ·\n· · · · · ·','Black needs just one more stone along the row.'],['Block with White','· · · □ · ·\n· · · ● · ·\n● ● ● ● ○ ·\n· · · ● · ·\n· · · □ · ·','Now extend the vertical three towards either marked point.']])
});
