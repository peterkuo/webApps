// Static game guide. Only use live directory entries as destinations.
const topics = [
  ['一起逛夜市','Around the night market',[
    ["goldfish-net","一人追著魚跑，一人停下來等魚游過來。哪一張紙網撐得久？","Chase a fish, then try waiting in one spot. Which paper scoop lasts longer?"],
    ["pocket-pet","如果你們輪流照顧小雞，交班前最想提醒對方哪件事？","If you took turns looking after the chick, what would you tell the next person?"],
    ["gold-claw","只剩十秒，你會瞄準小鑽石，還是再試一次大金塊？","Ten seconds left. Would you aim for the little diamond or try for the big nugget?"],
    ['pinball-line','你會把彈簧拉到底，還是留一點力？兩人各試一次，比比落點。','Would you pull the spring all the way back? Try two strengths and compare where the ball lands.'],
    ['pocket-rings','如果只剩三次按壓，你會用哪邊的水柱把圈推上去？','Three presses left. Which jet would you use to nudge a ring onto a peg?'],
    ['breakfast-rush','一人記點單、一人出餐。交換工作後，誰比較容易忘了翻面？','One player remembers the orders and the other cooks. Switch jobs. Who forgets to flip first?'],
    ['last-train','選一個路邊記號開始煞車。下一班要提早還是延後？','Choose a landmark for braking. Would you start earlier or later on your next run?'],
    ['lcd-beat','只用左右兩個鍵，怎麼讓接東西的遊戲越來越難？','How would you make a catching game harder with just two buttons?'],
    ['cross-beat','在路上要躲車，到了水面卻要跟著浮台走。哪次換步最難？','Dodge traffic, then ride the moving platforms. Which change of pace caught you out?']
  ]],
  ['比手快，也比眼尖','Quick hands, sharp eyes',[
    ["six-frames","如果只剩最後一張，你會等火車進站，還是拍下跳起來的貓？","One frame left. Would you wait for the train or catch the cat mid-jump?"],
    ["defrag-98","以前為什麼要等電腦把方格排好？你會先連擊，還是先處理紅色方格？","Why did computers once take time to rearrange blocks? Would you go for a streak or fix the red blocks first?"],
    ["critter-swap","一人找橫排，一人找直排。誰先找到可以連消兩次的交換方式？","Look for rows while your partner checks columns. Can either of you set up two matches in one swap?"],
    ["tile-2048","怎麼把最大的數留在角落？各玩三步，看看哪種移法留下最多空格。","Can you keep the largest tile in one corner? Take three moves each and compare the empty spaces."],
    ["bubble-pop","發射前各猜一次落點。瞄準線碰到牆以後，會轉向哪裡？","Predict the landing spot before you shoot. Which way will the bubble turn when it hits the wall?"],
    ["slime-volley","一人只用輕推，一人試著扣球。哪種打法能讓你們來回打得更久？","Try a soft touch and a smash. Which keeps the rally going longer?"],
    ["tank-bastion","如果拆掉這面牆，誰比較容易通過？先指出一條你想守住的路。","Who gets through more easily if that wall disappears? Point out the route you want to defend."],
    ["sky-raider","只剩一條窄縫時，你會先找出口，還是先拿補給？","When the gap narrows, do you look for an exit or go for the power-up?"],
    ["side-viper","你會先選護盾還是雷射？各試一局，看哪個選擇幫你飛得更遠。","Shield or laser first? Try one round each and see which takes you farther."],
    ["pong-72","如果把球拍變短一半，誰會比較難接球？","If the paddles were half as long, whose returns would be harder to reach?"],
    ["star-rocks","鬆開推進器以後，飛船還會往哪裡滑？先猜一次再試。","Which way will the ship drift after you release the thruster? Make a prediction before you try."],
    ["maze-chomp","剩下最後一顆能量球，你會立刻吃掉，還是留到被包圍時？","Would you take the last power orb now or save it until you are surrounded?"],
    ["barrel-climb","站在梯子旁等一等，還是再往前跑？先猜下一個桶子會滾到哪裡。","Wait beside the ladder or keep running? Guess where the next barrel will roll."],
    ["dig-tunnel","把兩條隧道接起來，會多一條退路，還是讓追兵抄近路？","If you join two tunnels, do you gain an escape route or give a pursuer a shortcut?"],
    ["bomb-grid","兩人各指一條可以轉彎的路。哪一條比較不容易走進死角？","Point out two routes with a turn. Which one is less likely to leave you stuck?"],
    ["duck-target","兩個飛盤同時出現，你會先追快的，還是先拿有把握的那一分？","Two discs at once. Would you follow the faster one first or take the easier point?"],
    ["jump-world","從同一塊磚起跳，輕按一下和按住跳躍鍵，落點會差多遠？","Start on the same block. How far do you land with a quick tap compared with a longer press?"],
    ["missile-guard","瞄準紅線現在的位置，和瞄準它下一秒的位置，哪一種比較容易攔下來？","Is it easier to aim at the streak or at the spot it will reach in a second?"],
    ["simon-tone","一個人記顏色，一個人記聲音，誰能接得更長？","One player remembers colors and the other listens for tones. Who can repeat a longer pattern?"],
    ["whack-mole","兩隻同時出現時，你會先敲哪一隻？為什麼？","When two moles pop up at once, which one do you tap first? Why?"],
    ["wire-loop","轉急彎時，分幾次短短地移動和一次滑過去，哪種比較穩？","At a tight bend, is one long drag steadier than several short ones?"],
    ["pixel-fighter","剩下幾秒而且血量領先，你會靠近還是退開？","With a lead and only seconds left, do you close in or step back?"],
    ["bubble-trap","一抓到就戳破，和等三顆聚在一起再戳，得分差多少？","How does your score change if you wait for three bubbles to gather before popping one?"],
    ["lunar-pad","你會先選寬平台練習，還是挑戰分數較高的窄平台？","Would you practice on a wide pad or try a narrow one for more points?"],
    ["centi-grid","如果先打頭、再改打中間，哪一次比較好守？","Which is easier to defend against after your first shot, a hit on the head or a hit in the middle?"],
    ["qbert-hop","想踩亮每一格又少走回頭路，第一步會往哪邊跳？","Which way would you hop first to light every cube with less backtracking?"],
    ["excite-hill","如果下一個跳台前只有一小段直路，你會把加速留到哪裡？","If there is only a short straight before the next ramp, when would you use the turbo?"],
    ["rope-swing","在最低點放手，和快到最高點才放手，落地的位置有什麼不同？","Where do you land if you release at the bottom of the swing compared with near the top?"],
    ["retro-pairs","你會怎麼把圖案和位置編成一段小故事？","Can you make up a story linking the pictures to their places?"],
    ["pixel-rpg","到了營地，先休息還是先鍛造武器？","At camp, would you rest or forge a stronger sword?"],
    ["street-brawl","什麼時候值得花體力用迴旋踢？","When would you spend some health on a spinning kick?"],
    ["line-claim","一次圈一大片和分次圈小塊，哪個方法比較容易保住畫好的線？","Is your trail safer with one big loop or several small ones?"],
    ["air-hockey","要繞過守門的球槌，該瞄準牆上哪一點？","Where on the wall would you aim to get around the other mallet?"],
    ["mini-town","同樣一筆預算，蓋新房子和在舊房子旁蓋公園，哪一種讓人口成長得快？","With the same budget, does a new home or a park beside an existing one grow the town faster?"],
    ["taiko-tap","先用手拍出節奏，會更容易跟上鼓點嗎？","Is it easier to follow the beat if you clap the rhythm first?"],
    ["topdown-quest","如果只能畫三個記號，你會在地圖上標出哪些地方？","If you could put just three marks on a map, which places would you mark?"],
    ['lane-rush','先猜下一個空隙會開在哪條車道，再把手機交給對方試試。','Call out the next gap in traffic. Hand the controls over and see who spots it first.'],
    ['bounce-grid','試著讓球分別碰到板子中央和邊緣。反彈方向有什麼不同？','Catch the ball at the centre of the paddle, then at its edge. How does the rebound change?'],
    ['vector-swarm','幾何圖形一出現，你會看哪裡找出可以穿過去的縫？','Where do you look for a gap as the shapes close in?'],
    ['grid-snake','蛇身越來越長，你會在什麼時候開始替自己留退路？','As the snake grows, when do you start planning an escape route?'],
    ['shaft-99','傳送帶和彈簧都在下面。你想踩哪一塊？為什麼？','A conveyor and a spring are both within reach. Which would you land on, and why?']
  ]],
  ['停一停，想下一步','Think a move ahead',[
    ['salvo-dos','如果第一發落得太近，下一發只改一個設定，你會改仰角還是力道？','If the first shot falls short, would you change the angle or the power? Try changing just one.'],
    ['mini-sokoban','箱子只能推。動手前，找出哪個角落一旦推進去就搬不出來。','Boxes can only be pushed. Can you spot a corner that would trap one for good?'],
    ['lights-out','按下一盞燈前，先猜哪些燈會一起變，再試著用更少步全關掉。','Predict which lights will change together, then try to clear the board in fewer taps.'],
    ['mono-drop','每人輪流放一塊。這次留下的洞，下一個人能填起來嗎？','Take turns placing pieces. Can the next player fill the gap you leave?'],
    ['twin-drop','先讓一組顏色消失，能不能讓另一組剛好落在一起？','Can you clear one colour so the next pair lands together?'],
    ['color-collapse','改變重力方向前，先猜哪兩塊顏色會靠在一起。','Before changing gravity, predict which two blocks will meet.'],
    ['fib-slide','看下一格預告，你會先合成大數，還是替新數字留空間？','Peek at the next tile. Would you merge now or save space for it?'],
    ['pipe-panic','沿水管用手指比一遍，哪一個轉彎最容易接錯？','Trace the pipes with a finger. Which bend is easiest to get wrong?']
  ]]
];

const art = `<svg viewBox="0 0 460 278" aria-hidden="true" shape-rendering="crispEdges">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#523890"/><stop offset=".58" stop-color="#ed6887"/><stop offset="1" stop-color="#ffc16a"/></linearGradient><pattern id="scan" width="2" height="5" patternUnits="userSpaceOnUse"><path stroke="#130d39" opacity=".2" d="M0 1h2"/></pattern></defs>
<path fill="#110f27" d="M16 244h409v10H16z"/><path fill="#75d9c1" d="M73 19h302v8h10v174h-10v9H66V28h7z"/>
<path fill="#29748a" d="M385 28h11v174h-11v8h-23v-9h23zM72 199h305v12H72z"/>
<path fill="#0d1a36" d="M91 36h216v9h8v133h-8v8H91v-8h-8V45h8z"/>
<path fill="url(#sky)" d="M95 48h208v126H95z"/>
<path fill="#ffdd83" d="M187 67h28v5h10v6h7v8h5v28h-7v7h-58v-7h-6V86h5v-8h7v-6h9z"/>
<path stroke="#ea7386" stroke-width="4" d="M166 101h73m-77 9h79"/>
<path fill="#5a4389" d="M95 106h15v-7h15v-8h12v7h11v7h14v7h14v6h53v-7h13v-7h11V93h15v10h14v8h21v20H95z"/>
<path fill="#25244e" d="M95 119h208v55H95z"/>
<path fill="#9eeed9" d="M185 119h30l70 55H116z"/><path fill="#3d356d" d="M189 119h22l61 55H128z"/>
<path stroke="#ffb16f" stroke-width="4" d="M200 121v6m0 7v10m0 10v17"/>
<path fill="#fb765c" d="M190 138h26v7h9v6h6v13h-56v-13h6v-6h9z"/><path fill="#161632" d="M193 141h20v7h-20zM179 164h10v5h-10zm38 0h10v5h-10z"/>
<path fill="#ffea96" d="M179 154h10v5h-10zm37 0h10v5h-10z"/>
<path fill="url(#scan)" d="M95 48h208v126H95z"/>
<path fill="#183650" d="M331 48h36v32h-36zm0 45h36v32h-36zM331 147h36v4h-36zm0 10h36v4h-36zm0 10h36v4h-36z"/>
<path stroke="#ffdb8d" stroke-width="5" d="M338 70l19-14m-14 45 12 16"/>
<path fill="none" stroke="#79dcc1" stroke-width="7" d="M110 207v20H60v-48H31v56h158"/>
<path fill="#100f29" d="M208 195h190v10h10v55H198v-55h10z"/>
<path fill="#ffe5ac" d="M208 187h190v10h10v49H198v-49h10z"/>
<path fill="#252341" d="M230 196h13v12h12v13h-12v13h-13v-13h-12v-13h12zM275 219h15v6h-15zm23 0h15v6h-15z"/>
<path fill="#f15652" d="M339 211h15v4h4v14h-4v4h-15v-4h-4v-14h4zm31-13h15v4h4v14h-4v4h-15v-4h-4v-14h4z"/>
<path stroke="#ffda80" stroke-width="5" d="M33 62h24M45 50v24m370 70h24m-12-12v24M125 63h10m-5-5v10M269 80h12m-6-6v12"/></svg>`;
const css = `
*{box-sizing:border-box}html{scroll-padding-top:18px;color-scheme:light}body{margin:0;background:#faf6ea;color:#201f39;font:17px/1.65 system-ui,sans-serif;overflow-wrap:anywhere}a{color:inherit;text-underline-offset:.24em}a:hover{text-decoration-thickness:3px}a:focus-visible{outline:4px solid #da4b13;outline-offset:4px}
.wrap{width:min(1140px,91%);margin:auto}header,nav,.foot,.actions,.jump{display:flex;align-items:center;flex-wrap:wrap;gap:12px 22px}header,.foot{justify-content:space-between;padding-block:14px;font-weight:670}header a,.foot a,.jump a,.actions a{display:inline-flex;align-items:center;min-height:44px}nav{font-size:15px}.brand{font-size:21px;letter-spacing:-.03em;text-decoration:none}.brand i{color:#bf412b;margin-inline-end:.45em;font:900 18px monospace}
.hero{display:grid;grid-template-columns:1.14fr 1fr;background:#24213f;color:#fff2ce;align-items:center;border-bottom:7px solid #ea694c;padding:36px 4.5%;gap:12px;border-radius:16px}.hero svg{width:100%;height:auto}.hero p{max-width:32em;color:#f8f2ff;margin:16px 0 24px;line-height:1.7}.eyebrow,.num{font:700 15px/1.4 ui-monospace,monospace;letter-spacing:.06em}.eyebrow{color:#87e4ce}h1,h2,h3{line-height:1.2;letter-spacing:-.02em;margin:0;text-wrap:balance}h1{font-size:clamp(32px,4.35vw,56px);margin-top:12px}h2{font-size:clamp(24px,3vw,32px)}h3{font-size:21px}.cta{display:inline-flex;align-items:center;min-height:48px;padding:10px 18px;background:#ffdc76;color:#201f39;font-weight:800;border-radius:6px;text-decoration:none;box-shadow:0 4px #c86747}.cta:hover{background:#fff2c6}.jump{padding-block:18px;border-bottom:1px solid #c6c2b5;font-size:16px;font-weight:670;gap:4px 24px}.jump a{text-decoration-color:#d36b44}.intro{max-width:52em;margin:22px 0 0}.set{margin:40px 0}.set h2{display:flex;align-items:center;gap:13px;margin-bottom:20px}.set h2 span{font:800 15px monospace;color:#a13e23}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.game{display:flex;flex-direction:column;background:#fffefa;border:1px solid #d4d0c5;border-radius:12px;padding:20px;gap:12px}.game p{margin:0}.caption{display:flex;align-items:center;gap:14px}.tile{flex:none;width:48px;height:48px;padding:10px;stroke:currentColor;stroke-width:1.8;fill:none;stroke-linejoin:round;stroke-linecap:round;background:#a6e7d3;border-radius:8px}.game:nth-child(3n+2) .tile{background:#ffdfa0}.game:nth-child(3n) .tile{background:#dddaff}.prompt{padding-left:12px;border-left:3px solid #ffba82;color:#5c4538;font-size:16px}.actions{margin-top:auto;gap:12px 18px}.actions a{font-weight:700;font-size:16px}.play{background:#29264b;color:white;padding:6px 16px;text-decoration:none;border-radius:6px}.play:hover{background:#126059}.extra{padding:24px;border-radius:12px;background:#e2ece2}.extra a{font-weight:700;display:inline-flex;min-height:44px;align-items:center;margin-inline-end:24px}.foot{margin-top:36px;padding:22px 0;border-top:1px solid #c6c2b5;font-size:15px}.hint{font-size:16px;color:#514f60}
@media(max-width:880px){.grid{grid-template-columns:repeat(2,1fr)}.hero{grid-template-columns:1.2fr 1fr;padding:28px 24px}.wrap{width:93%}}@media(max-width:680px){body{font-size:16px}.wrap{width:91%}header{padding-block:6px;font-size:16px;gap:6px}nav{gap:12px}.hero,.grid{grid-template-columns:1fr}.hero{padding:24px 20px 10px}.hero svg{max-width:310px;justify-self:center}.hero p{margin:14px 0 18px}.jump{gap:0 14px;font-size:15px;padding-block:12px}.set{margin:28px 0}.game{padding:17px;gap:10px}.set h2{margin-bottom:16px}.actions a{font-size:15px}.foot{gap:6px 12px}}
`;

export function buildRetroPage(lang,apps,groups) {
  const zh=lang==='zh-TW', say=(tw,en)=>zh?tw:en;
  const root='https://peterkuo.github.io/webApps/', url=code=>root+'about/'+(code==='zh-TW'?'zh-tw/':'')+'retro-games/';
  const other=zh?'en':'zh-TW', back=zh?'../../':'../';
  const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const index=new Map(apps.map(a=>[a.slug,a]));
  const ids=groups.retroGames;
  if(!ids.length||ids.some(id=>!index.has(id)))throw Error('Unlisted retro game');
  const known=new Set(topics.flatMap(g=>g[2].map(row=>row[0])));
  const latest=ids.filter(id=>!known.has(id)).map(id=>[id,'交換一次操作，看看你們會用不同的方法過同一關嗎？','Trade places. Would you both try the same move?']);
  const sections=[...topics,['新上架','New arrivals',latest]].map(([a,b,rows])=>[say(a,b),rows.filter(r=>ids.includes(r[0]))]).filter(([,rows])=>rows.length);
  const show=a=>esc(say(a.nameZh,a.nameEn));
  const title=say('懷舊小遊戲百科','Retro Mini-Games');
  const desc=say('從夜市彈珠台到掌上遊戲，選一款在手機或電腦上玩。大人分享兒時回憶，小朋友出主意，一起聊聊 50 年電玩史。','Explore 50 years of play on a phone or computer. Take turns with a child, compare tactics and share memories of night markets, arcades and handheld games.');
  const route=slug=>'../'+slug+'/';
  const cards=sections.map(([name,rows],i)=>`<section class="set" id="set-${i}"><h2><span>0${i+1}</span>${name}</h2><div class="grid">${rows.map(([slug,q,qe])=>{
    const a=index.get(slug);return `<article class="game" data-game="${slug}">
<div class="caption"><svg viewBox="0 0 24 24" class="tile" aria-hidden="true">${a.iconInner}</svg><h3>${show(a)}</h3></div>
<p>${esc(say(a.sumZh,a.sumEn))}</p>
<p class="prompt">${say(q,qe)}</p>
<div class="actions"><a class="play" href="https://peterkuo.github.io/${slug}/?lang=${lang}" aria-label="${say('玩','Play ')}${show(a)}">${say('玩一局','Play')} ↗</a>
<a href="${route(slug)}" aria-label="${show(a)} · ${say('玩法介紹','Guide')}">${say('玩法介紹','Guide')}</a></div>
</article>`;
  }).join('\n')}</div></section>`).join('\n');
  const ld={'@context':'https://schema.org','@type':'CollectionPage',name:title,url:url(lang),description:desc,inLanguage:lang,mainEntity:{'@type':'ItemList',numberOfItems:ids.length,itemListElement:sections.flatMap(s=>s[1]).map(([id],i)=>({'@type':'ListItem',position:i+1,url:new URL(route(id),url(lang)).href}))}};
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · ${ids.length} ${say('款遊戲｜TaiOne','games | TaiOne')}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url(lang)}">
<link rel="alternate" hreflang="zh-TW" href="${url('zh-TW')}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="x-default" href="${url('en')}">
<meta property="og:type" content="website"><meta property="og:title" content="${title} · TaiOne"><meta property="og:url" content="${url(lang)}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${root}about/cards/pinball-line.svg">
<link rel="icon" href="${back}../icons/app-192.png">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${css}</style></head>
<body id="top"><div class="wrap">
<header><a class="brand" href="../"><i aria-hidden="true">◆</i>TaiOne</a>
<nav><a href="${back}../?tag=retroGames&amp;lang=${lang}">${say('回遊戲清單','Game list')}</a><a hreflang="${other}" lang="${other}" href="${zh?'../../retro-games/':'../zh-tw/retro-games/'}">${say('English','繁體中文')}</a></nav></header>
<main><section class="hero"><div>
<div class="eyebrow">${title}　/　${ids.length} ${say('款','games')}</div>
<h1>${say('把 50 年電玩史<br>裝進手機與電腦','50 years of play.<br>Now it’s your turn.')}</h1>
<p>${say('「我小時候就是玩這個！」從夜市彈珠台開始，一人玩一局。換手時，講一段當年的故事，再聽聽孩子想怎麼玩。','“I used to play this!” Pick a game on your phone or computer, tell a child where you first played it, then hand it over and see what they do differently.')}</p>
<a class="cta" href="#set-0">${say('從夜市開始','Start at the night market')} ↓</a></div>${art}</section>
<nav class="jump" aria-label="${say('挑選玩法','Choose a theme')}">${sections.map(([name],i)=>'<a href="#set-'+i+'">'+name+'</a>').join('')}</nav>
<p class="intro">${say('以前在夜市拉彈簧、在掌機按兩顆鍵，到了電腦前又能用方向鍵推箱子。這裡用原創的短篇遊戲，讓一家人從手上的動作，聊到遊戲機和玩法怎麼一路改變。','A spring launcher at a Taiwanese night market, two buttons on a handheld, arrow keys at a desk. These original short games give families a way to explore how the controls changed and what still feels familiar.')}</p>
<p class="hint">${say('手機直接點開就能玩。支援全螢幕的桌機瀏覽器可在遊戲中按 F 放大，按 Esc 退出。想留著玩，可從各款介紹頁下載離線版。','Play in a browser. On supported computers press F inside a game for full screen and Esc to exit. Each guide also links to an offline copy.')}</p>
${cards}
<aside class="extra"><h2>${say('延伸遊玩','More to try')}</h2>
<p>${say('再來一局推理、閃躲或拼圖？這三款也能在原本的益智分類找到。','Try a deduction puzzle, a dodging challenge or a block puzzle from the puzzle collection.')}</p>
${['minesweeper-pro','dodge-99','block-zen'].filter(id=>index.has(id)).map(id=>'<a href="'+route(id)+'">'+show(index.get(id))+' ↗</a>').join('')}</aside>
</main><footer class="foot"><a href="../">${say('全部作品介紹','All guides')}</a><a href="#top">${say('回到頂端','Back to top')} ↑</a></footer>
</div></body></html>
`;
}
