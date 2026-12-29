'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Try the scoring idea. Match the committed characters in the model phrase.');paint('今天下雨');choose('The target is 今天下雨 (“It’s raining today”). Compare three committed answers.',['今天下雨','今下雨','今天下雪'],i=>{paint(['今 天 下 雨','今 ＿ 下 雨','今 天 下 雪'][i]);say(['All four characters match.','One omission. 下 and 雨 still line up.','One substitution. 雪 means snow.'][i])})
});
