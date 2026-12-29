'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
chess('Start by counting liberties in this corner. Black is ● and White is ○.',[['Before','· ○ ● ·\n○ ○ ● ·\n· ● · ·\n● · · ·','Look at the empty point in the corner.'],['Count liberties','□ ○ ● ·\n○ ○ ● ·\n□ ● · ·\n● · · ·','White has two empty neighbours. Playing in the corner now would be suicide for Black. Try closing the lower gap instead.'],['Put White in atari','· ○ ● ·\n○ ○ ● ·\n● ● · ·\n● · · ·','White’s only liberty is now the corner. This is a liberty-counting exercise.']])
});
