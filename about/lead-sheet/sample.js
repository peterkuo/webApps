'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Transpose an isolated major chord. The chord label stays with the same word.');range('Semitones',-5,5,0,n=>{let chord=['G','A♭','A','B♭','B','C','D♭','D','E♭','E','F'][n+5];paint('['+chord+']Morning');say('Chord label · '+chord+' major. No playback.')})
});
