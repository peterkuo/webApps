'use strict';
mountExample(({ask,say,paint,btn,choose,compare,quiz,slides,range,field,draw,line,dot,pad,time,every,hills,chess,make,surface,controls,result})=>{
ask('Choose a hand, then reveal the computer’s choice. This local illustration skips the online verification protocol.');const a=['Rock','Paper','Scissors'];let choice=-1,other=-1;paint('Waiting for a hand');a.forEach((v,i)=>btn(v,()=>{if(choice!==-1)return say('Your choice is locked. Reveal both hands.');choice=i;other=Math.floor(Math.random()*3);paint('Choices locked');say('Ready to reveal.')}));btn('Reveal',()=>{if(choice<0)return say('Choose a hand first.');paint('You · '+a[choice]+'\nComputer · '+a[other]);say(['Draw','You win','Computer wins'][(choice-other+3)%3]);choice=-1})
});
