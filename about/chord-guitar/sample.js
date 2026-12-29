'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Read a C major shape from the thickest string to the thinnest. X means mute.',['Open C','Third-fret barre','Eighth-fret barre'],i=>{paint(['X   3   2   0   1   0','X   3   5   5   5   3','8   10   10   9   8   8'][i]);say(['Two open strings','A-shape position','E-shape position'][i])})
});
