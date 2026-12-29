'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
choose('Clean one copied line at a time.',['PDF line break','Duplicate row','Tracking tag'],i=>{const before=['The gallery opens\\nat ten.'.replace('\\n','\n'),'Paper\nInk\nPaper','example.org/?id=2&utm_source=demo'][i];paint(before);say('Result · '+[before.replace('\n',' '),[...new Set(before.split('\n'))].join(', '),before.split('&')[0]][i])})
});
