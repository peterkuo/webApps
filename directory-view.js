'use strict';

// Use screen dimensions so rotating or splitting a tablet window keeps its default.
function directoryTextSize(read, save) {
  const buttons = ['smallerText','defaultText','largerText'].map(id=>document.getElementById(id));
  const sizes = [
    // App name, secondary text, controls and instructions (CSS px).
    [16,12,14], [18,14,16], [20,16,18], [23,18,20], [26,20,22]
  ];
  const tablet = matchMedia('(any-pointer: coarse)').matches &&
    Math.min(screen.width,screen.height) >= 600;
  const preferred = tablet ? 2 : 1;
  const stored = read('textSize');
  let level = /^[0-4]$/.test(stored) ? Number(stored) : preferred;
  function apply() {
    const root = document.documentElement;
    root.dataset.textSize = level;
    const [name, detail, control] = sizes[level];
    root.style.setProperty('--name-size',name+'px');
    root.style.setProperty('--detail-size',detail+'px');
    root.style.setProperty('--control-size',control+'px');
    buttons[0].disabled = level === 0;
    buttons[2].disabled = level === sizes.length-1;
  }
  buttons.forEach((button,i)=>{
    button.onclick = () => {
      level = i===1 ? preferred : level+i-1;
      save('textSize',i===1 ? 'auto' : String(level));
      apply();
    };
  });
  apply();
  return labels => {
    for (const button of buttons) {
      button.title = labels[button.id];
      button.setAttribute('aria-label',button.title);
    }
  };
}

// Standalone copy for each directory. No data or network dependency between sites.
// Keys in each group are the current public URL paths, independent of language.
const directoryGroups = {
  timeTools: ['clock','countdown','timer','focus-clock','stopwatch','simple-stopwatch','hiit-tabata','cycle-private','pill-relay','snap-urgency','dot-year','life-dial','time-dial','incense-timer','sand-glass','day-clock','us-183-test','tw-roc-date','ca-pr-citizenship','jp-wareki-lens','kr-annual-leave','kr-age-man'],
  mathTools: ['calculator','mental-math','counter','trip-tax','rent-power','fire-planner','mortgage-lab','tax-radar','make-ten','labor-receipt','secret-scale','cart-split','column-math','times-grid','frac-slice','balance-beam','pan-scale','jp-invoice-calc','us-plan-showdown','change-tray','chip-tray','recipe-scale','owe-you-one','quick-quote','simple-calculator','us-ss-breakeven','de-sepa-qr','de-nebenkosten-check','fr-rupture-conv','jp-income-wall','jp-furusato','jp-med-cap','us-mileage-log','de-kleinunternehmer','de-minijob-midijob','de-elterngeld','de-steuerklasse','de-rundfunk-check','uk-100k-trap','uk-sdlt-calc','uk-ir35-rate','uk-student-loan','uk-state-pension-ni','uk-isa-split','kr-card-25','kr-salary-net','kr-brokerage-fee','kr-jeonse-guard','kr-severance-calc','kr-wolse-convert','tw-labor-audit','us-1099-tax','us-ot-audit','us-w2-vs-1099','kr-gift-tax','bill-split'],
  typingTools: ['typing-studio','typing-test-zh','typing-test-en','world-words','dictation-box','letter-shards','prism-letter','zh-convert','one-verse'],
  writingTools: ['note-paper','scrolling-text','big-text-board','snap-polish','sign-local','batch-pix','flash-deck','pdf-forge','film-carousel','mask-study','print-sheet','id-photo-crop','watermark-shield','resume-craft','parcel-board','spot-report','remote-guide','list-match','atelier-notes','recorder-board','offline-answering','off-duty-slip','emboss-label','teleprompter','serendipity-log','face-to-face','clapperboard','reframe-ask','bp-logbook','handsfree-log','doc-cam','door-note','sos-card','text-diff','safe-lock-check','de-kuendigung','uk-flight-uk261','fr-preavis-lettre','de-mietminderung','uk-section21-notice','jp-noshi-guide','tw-legal-letter','uk-deposit-check','us-deposit-law','us-medbill-shield'],
  lights: ['night-light','fill-light','lightbox','ray-mirror','chat-blur','pixel-peel','sky-swatch','delay-mirror','swatch-fan','screen-check','freeze-glass','neg-loupe','camera-lucida','clear-loupe'],
  measures: ['find-me','clinometer','sound-meter','booth-caliper','pulse-read','meter-pair','pin-guide','align-dial','still-here','screen-ruler','angle-bench','volvelle','pocket-tape','sun-compass','screw-mat','equal-tape','jp-post-size','us-ship-box','de-pfand-porto','uk-royalmail-size','kr-delivery-box'],
  music: ['tempo','tuner','ear-wordle','sound-nest','sight-read','blind-tempo','pocket-radio','tone-wheel','pocket-kalimba','auto-echo','beat-echo','echo-ring','music-strip','wind-chime'],
  twoPlayer: ['xiangqi','xiangqi-master','chess','chess-master','othello','othello-master','gomoku','gomoku-master','connect-four','battleship','rock-paper-scissors','amazons','checkers','dark-chess','go-19x19','go-19x19-master','liars-dice','mancala','quoridor','shogi','chess-clock','backgammon','backgammon-master','belote','blind-ten','canasta','cheat','daifugo','dots-and-boxes','durak','five-card-draw','five-card-stud','go-9x9','go-9x9-master','hive','hongkong-mahjong','nine-mens-morris','hex','hex-master','quarto','shogi-master','split-clash','stratego','ultimate-ttt','chinese-checkers'],
  fun: ['dice','drinks','lucky-top','same-frame','stage-draw','chroma-daily','sync-check','undercover-pass','finger-roulette','big-two','personal-color','word-guess-daily','pick-red','chinese-poker','texas-holdem','sudoku-zen','shelf-pick','desk-stand','brain-pulse','wash-label','tilt-charades','block-zen','one-stroke','high-low-stage','table-mines','sand-sort','slide-wood','blackbox-bomb','schulte-chain','blind-arrow','stand-up-crowd','stage-buzzer','net-fold','flip-score','warm-cup','nature-heuristics','daily-cut','voxel-view','iching-coins','stage-cue','breath-halo','bingo-cage','mental-bullets','quiz-buzzer','sand-frame','finish-together','lock-check','filter-tag','qr-maker','dodge-99','jp-rent-audit','jp-rirekisho','jp-taikyo-check','oh-hell','old-maid','pitch-snipe','pocket-omr','pyramid-solitaire','beam-daily','blackjack','bridge','brim-drop','code-defuse','color-wild','crazy-eights','cribbage','doodle-relay','dou-dizhu','euchre','fold-clap','freecell','gin-rummy','hearts','hot-word','ink-stone','last-sliver','mcr-mahjong','ninety-nine','omaha','orbit-golf','riichi-mahjong','rummy-500','secret-ballot','sevens','sichuan-mahjong','skat','solitaire','spades','spider-solitaire','taiwan-mahjong','teen-patti','ten-and-half','tractor','tripeaks-solitaire','twenty-four'],
  other: []
};

function directoryCategory(id) {
  return Object.keys(directoryGroups).find(key=>directoryGroups[key].includes(id)) || 'other';
}

// Only opt in tools whose worker and first-load code support this entry.
function directoryURL(href,language) {
  const url=new URL(href);
  url.searchParams.set('lang',language);
  if (url.origin==='https://peterkuo.github.io' && ['/note-paper/','/focus-clock/','/same-frame/'].includes(url.pathname)) {
    url.searchParams.set('from','webApps');
    url.searchParams.set('__launch','browser'); // The worker chooses its cache before site.js runs.
  }
  return url.href;
}

// A tap can end in a MouseEvent on iOS. Classify the gesture, not click.pointerType.
function guardLinkGesture(box) {
  let start, canceled=false;
  box.addEventListener('pointerdown',event=>{
    start=event;
    canceled=event.isPrimary===false || event.button!==0;
  });
  function track(event) {
    if (!start) return;
    if (event.pointerId!==start.pointerId ||
        Math.hypot(event.clientX-start.clientX,event.clientY-start.clientY)>8) canceled=true;
    if (event.type==='pointerup') {
      if (event.timeStamp-start.timeStamp>=500) canceled=true;
      start=null;
    }
  }
  box.addEventListener('pointermove',track);
  box.addEventListener('pointerup',track);
  for (const type of ['pointercancel','contextmenu','dragstart']) {
    box.addEventListener(type,()=>{ canceled=true; start=null; });
  }
  box.addEventListener('click',event=>{
    // Only cancel a pointer click. Let the browser handle all navigation.
    if (event.detail && canceled) event.preventDefault();
  });
}

// A mouse drag starting on the icon or in the gutter has no native text caret.
// Use a character offset inside the link, or the nearest edge outside its text.
// Touch selection and the link context menu stay native.
function textCaret(x,y) {
  const caret=document.caretPositionFromPoint?.(x,y);
  if (caret) return [caret.offsetNode,caret.offset];
  const range=document.caretRangeFromPoint?.(x,y);
  if (range) return [range.startContainer,range.startOffset];
}

function selectFromEdges(box,first,last,secondLine) {
  let dragged=false;
  box.addEventListener('click',event=>{
    if (dragged && event.detail && event.pointerType!=='touch') event.preventDefault();
    dragged=false;
  },true);
  box.addEventListener('pointerdown',event=>{
    dragged=false;
    if (event.pointerType!=='mouse' || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const x=event.clientX;
    const y=event.clientY;
    const start=secondLine && y>=secondLine.getBoundingClientRect().top ? secondLine : first;
    const rect=start.getBoundingClientRect();
    const tail=last?.getBoundingClientRect();
    const rtl=getComputedStyle(first).direction==='rtl';
    const reverse=tail && y>=tail.top && y<=tail.bottom && (rtl ? x<tail.left : x>tail.right);
    const text=event.target.closest('strong,small,code,time');
    let anchor,offset;
    if (text) {
      const caret=textCaret(x,y);
      if (!caret || !text.contains(caret[0])) return;
      [anchor,offset]=caret;
    } else {
      if (!reverse && (rtl ? x<=rect.right : x>=rect.left)) return;
      anchor=reverse ? last.lastChild : start.firstChild;
      offset=reverse ? anchor.length : 0;
    }
    function move(e) {
      if (!(e.buttons&1)) return stop();
      if (!dragged && Math.hypot(e.clientX-event.clientX,e.clientY-event.clientY)<4) return;
      dragged=true;
      const caret=textCaret(e.clientX,e.clientY);
      if (caret) window.getSelection().setBaseAndExtent(anchor,offset,...caret);
    }
    function stop() {
      window.removeEventListener('pointermove',move);
      window.removeEventListener('pointerup',stop);
      window.removeEventListener('pointercancel',stop);
      window.removeEventListener('blur',stop);
    }
    window.addEventListener('pointermove',move);
    window.addEventListener('pointerup',stop);
    window.addEventListener('pointercancel',stop);
    window.addEventListener('blur',stop);
  });
}

// Keep native link menus, but let a drag select text instead of moving the URL.
function selectableLink(link) {
  link.draggable = false;
  link.addEventListener('click',event=>{
    if (!event.detail) return; // Keyboard and programmatic activation.
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.containsNode(link,true)) {
      event.preventDefault();
    }
  });
}

function directoryView(container, prefix, defaultMode) {
  const sort = document.getElementById('sort');
  const direction = document.getElementById('direction');
  const modes = ['category','modified','created','byName','recent','favorites'];
  const order = Object.keys(directoryGroups);
  const read = key => {
    try { return localStorage.getItem(prefix + key); } catch { return null; }
  };
  const save = (key,value) => {
    try { localStorage.setItem(prefix + key, value); } catch { /* in-memory fallback */ }
  };
  const labelSizes = directoryTextSize(read,save);
  const saved = read('mode');
  let mode = modes.includes(saved) ? saved : defaultMode;
  let ascending = read('ascending') === 'true';
  let items = [], labels, lang, visible;
  const favorites = new Set();
  const visits = new Map();
  const headings = new Map();
  for (const key of modes) sort.add(new Option('',key));

  function decorate(item) {
    const {id,row,star} = item;
    item.category = directoryCategory(id);
    if (read('star.'+id) === '1') favorites.add(id);
    const date = Number(read('visit.'+id));
    if (Number.isFinite(date) && date>0 && date<=Date.now()) visits.set(id,date);
    star.textContent = favorites.has(id) ? '★' : '☆';
    star.setAttribute('aria-pressed',String(favorites.has(id)));
    star.onclick = () => {
      if (favorites.has(id)) favorites.delete(id);
      else favorites.add(id);
      const on = favorites.has(id);
      save('star.'+id,on?'1':'0');
      star.textContent = on ? '★' : '☆';
      star.setAttribute('aria-pressed',String(on));
      if (mode === 'favorites') {
        render();
        star.focus({preventScroll:true});
      }
    };
    function visit(event) {
      if (event.defaultPrevented || !event.target.closest('a') || event.button > 1) return;
      const now = Date.now();
      visits.set(id, now);
      save('visit.'+id, String(now));
    }
    row.addEventListener('click',visit);
    row.addEventListener('auxclick',visit);
  }

  function filter() {
    const counts = new Map();
    let total = 0;
    for (const item of items) {
      item.row.hidden = !visible(item,labels[item.category]);
      if (!item.row.hidden) {
        total++;
        counts.set(item.category,(counts.get(item.category)||0)+1);
      }
    }
    for (const [key,h] of headings) {
      h.hidden = !counts.has(key);
      h.lastChild.textContent = counts.get(key) || 0;
    }
    return total;
  }

  function render() {
    sort.value = mode;
    const dated = mode === 'created' || mode === 'modified';
    direction.hidden = !dated;
    direction.textContent = ascending ? '↑' : '↓';
    direction.title = labels[ascending?'oldFirst':'newFirst'];
    direction.setAttribute('aria-label',direction.title);
    const collator = new Intl.Collator(lang,{numeric:true,sensitivity:'base'});
    const format = new Intl.DateTimeFormat(lang,{year:'numeric',month:'short',day:'numeric',
      hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
    function compare(a,b) {
      if (mode === 'category') return order.indexOf(a.category)-order.indexOf(b.category);
      if (mode === 'byName') return collator.compare(a.name(),b.name());
      if (mode === 'favorites') return Number(favorites.has(b.id))-Number(favorites.has(a.id));
      if (mode === 'recent') return (visits.get(b.id)||0)-(visits.get(a.id)||0);
      if (!a[mode] || !b[mode]) return Number(!!b[mode])-Number(!!a[mode]);
      return (a[mode]-b[mode])*(ascending?1:-1);
    }
    const fragment = document.createDocumentFragment();
    headings.clear();
    for (const item of [...items].sort(compare)) {
      const key = item.category;
      if (mode === 'category' && !headings.has(key)) {
        const h = document.createElement('h2');
        h.className = 'group';
        h.append(labels[key],document.createElement('span'));
        headings.set(key,h);
        fragment.append(h);
      }
      item.star.setAttribute('aria-label',labels.star+' · '+item.name());
      const stamp = dated ? item[mode] : mode==='recent' ? visits.get(item.id) : 0;
      item.date.hidden = !stamp;
      item.date.textContent = stamp ? format.format(stamp) : '';
      fragment.append(item.row);
    }
    container.replaceChildren(fragment);
    filter();
  }

  sort.onchange = () => {
    mode = sort.value;
    save('mode',mode);
    render();
  };
  direction.onclick = () => {
    ascending = !ascending;
    save('ascending',String(ascending));
    render();
  };
  window.addEventListener('pageshow',event=>{
    if (event.persisted && mode==='recent') render();
  });
  return {
    setItems(list, matches) {
      items = list;
      visible = matches;
      items.forEach(decorate);
      if (labels) render();
    },
    translate(code,t) {
      labels = t;
      labelSizes(t);
      lang = code;
      sort.setAttribute('aria-label',t.sortBy);
      for (const option of sort.options) option.textContent = t[option.value];
      render();
    },
    filter
  };
}
