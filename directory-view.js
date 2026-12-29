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
  twoPlayer: ['chess-brilliant','xiangqi-brilliant','shogi-brilliant','go-9x9-brilliant','go-19x19-brilliant','checkers-brilliant','dots-and-boxes-brilliant','draughts','draughts-brilliant','draughts-master','gomoku-brilliant','hex-brilliant','othello-brilliant','quoridor-brilliant','hive-brilliant','xiangqi','xiangqi-master','chess','chess-master','othello','othello-master','gomoku','gomoku-master','connect-four','battleship','amazons','checkers','dark-chess','go-19x19','go-19x19-master','go-9x9','go-9x9-master','mancala','quoridor','shogi','shogi-master','backgammon','backgammon-master','dots-and-boxes','hive','nine-mens-morris','hex','hex-master','quarto','stratego','ultimate-ttt','chinese-checkers','chess-clock'],
  cardGames: ['taiwan-mahjong','riichi-mahjong','hongkong-mahjong','mcr-mahjong','sichuan-mahjong','big-two','texas-holdem','omaha','pick-red','chinese-poker','belote','canasta','cheat','daifugo','durak','five-card-draw','five-card-stud','oh-hell','old-maid','pyramid-solitaire','blackjack','bridge','color-wild','crazy-eights','cribbage','dou-dizhu','euchre','freecell','gin-rummy','hearts','ninety-nine','rummy-500','sevens','skat','solitaire','spades','spider-solitaire','teen-patti','ten-and-half','tractor','tripeaks-solitaire','twenty-four','chip-tray','solitaire-klondike'],
  partyGames: ['rock-paper-scissors','liars-dice','dice','stage-draw','sync-check','undercover-pass','finger-roulette','tilt-charades','high-low-stage','blackbox-bomb','blind-arrow','stand-up-crowd','stage-buzzer','flip-score','bingo-cage','quiz-buzzer','split-clash','code-defuse','doodle-relay','hot-word','secret-ballot','blind-ten','stage-cue','charades-headband'],
  puzzles: ['chroma-daily','word-guess-daily','sudoku-zen','beam-daily','fold-clap','daily-cut','brim-drop','orbit-golf','last-sliver','dodge-99','make-ten','block-zen','one-stroke','ray-mirror','table-mines','sand-sort','slide-wood','schulte-chain','brain-pulse','still-here','align-dial','pixel-peel','block-blast-zen','nonogram-picross','water-sort-zen','mahjong-solitaire','minesweeper-pro'],
  mathTools: ['at-kuendigung','ae-vat-corp','sa-nitaqat-calc','se-pantbrev-lagfart','se-rot-rut','ie-redundancy-pay','ie-stamp-htb','ie-vrt-import','se-moms-calc','be-vakantiegeld','pt-imt-buy','mx-isr-neto','mx-iva-retencion','at-svs-epu','be-atn-car','be-bruto-netto','be-registratie','be-kadastraal-ov','at-nova-car','ae-dld-buy','rebalance-calc','my-ea-ot-leave','my-roadtax-calc','my-stamp-rpgt','my-sst-invoice','my-dsr-loan','ie-paye-usc','ph-13th-separation','ph-bir-8pct','ph-cgt-dst','ph-ot-nightdiff','ph-pagibig-loan','ph-train-net','ie-cgt-exit','ie-rtb-rent','se-isk-skatt','se-semester-pay','se-uppsagning','no-formuesskatt','no-oppsigelse','no-skatt-netto','no-sykepenger','pl-ikze-ike','pl-vat-split','pl-l4-chorobowe','pl-wypowiedzenie','at-familienbonus','at-miet-kaution','pl-zus-ulga','be-huur-index','be-btw-freelance','se-vab-sjuklon','pt-arrendamento','pt-irs-netto','pt-imi-calc','pt-recibos-verdes','dk-bolig-skat','dk-feriepenge','dk-forskerordning','dk-leje-depositum','dk-opsigelse','mx-finiquito','mx-resico-tax','pt-mais-valias','mx-infonavit-pts','mx-ptu-calc','ae-ejari-chiller','ae-golden-visa','ae-iloe-salary','ae-ot-leave','ae-rera-rent','mx-uma-convert','sa-ejar-rent','sa-eosb-calc','sa-gosi-salary','sa-ot-leave','sa-zakat-cit','se-bolan-amortering','dk-lon-netto','my-epf-pcb','pl-pit-netto','se-lone-netto','vn-pit-refund','vn-property-fee','vn-tet-bonus','vn-vat-invoice','th-income-tax','th-land-transfer','th-ot-calc','th-rental-law','th-severance-pay','th-sso-salary','th-vat-wht','vn-ot-calc','vn-severance-pay','my-income-tax','my-tenancy-stamp','my-zakat-rebate','ph-rent-control','ph-retirement-ra7641','ie-bik-car','ie-pension-relief','ie-vat-split','ph-vat-ewt','no-feriepenger','no-ask-skatt','no-bolig-doc','no-elbil-mva','no-mva-enk','pl-uop-vs-b2b','pl-najem-ryczalt','pl-pcc-buy','at-brutto-netto','at-abfertigung','at-kaufnebenkosten','at-pendlerpauschale','be-opzeg-notice','be-ecocheque-meal','pt-nhr-ifici','pt-iva-calc','pt-rescisao-calc','dk-aktieskat','dk-korselsfradrag','dk-moms-freelance','mx-aguinaldo-vac','mx-isai-buy','ae-gratuity-eos','ae-traffic-salik','sa-iqama-fees','sa-rett-vat','calculator','simple-calculator','counter','trip-tax','bill-split','rent-power','fire-planner','mortgage-lab','tax-radar','labor-receipt','cart-split','jp-invoice-calc','jp-rent-audit','jp-taikyo-check','jp-income-wall','jp-furusato','jp-med-cap','us-plan-showdown','us-ss-breakeven','us-mileage-log','us-1099-tax','us-ot-audit','us-w2-vs-1099','de-sepa-qr','de-nebenkosten-check','de-kleinunternehmer','de-minijob-midijob','de-elterngeld','de-steuerklasse','de-rundfunk-check','uk-100k-trap','uk-sdlt-calc','uk-ir35-rate','uk-student-loan','uk-state-pension-ni','uk-isa-split','kr-card-25','kr-salary-net','kr-brokerage-fee','kr-jeonse-guard','kr-severance-calc','kr-wolse-convert','kr-gift-tax','tw-labor-audit','fr-rupture-conv','change-tray','quick-quote','secret-scale','tw-car-tax','tw-house-closing','tw-income-tax','tw-nhi-family','fr-auto-entrepreneur','fr-brut-net','fr-frais-km','fr-frais-notaire','fr-quotient-familial','unit-price-pk','ca-ccb-check','ca-cpp-oas','ca-gst-hst','ca-land-transfer','ca-prov-tax','ca-rent-increase','ca-rrsp-tfsa','ca-t2125-home','buy-vs-rent','compound-lab','discount-stack','ledger-lite','graph-calc','oven-convert','fx-pocket-cheat','sub-radar','tdee-macro','plate-calc','recipe-scaler','au-bond-notice','au-hecs-help','au-leave-loading','au-medicare-mls','au-abn-bas','au-negative-gear','au-redundancy-pay','au-stamp-duty','au-super-tax','sg-absd-stamp','sg-bto-grant','sg-cdc-gst','sg-coe-parf','sg-compass-check','sg-cpf-split','sg-income-tax','sg-mom-notice','sg-tenancy-stamp','hk-freelance-tax','hk-gov-rates','hk-mortgage-stress','hk-mpf-offset','hk-public-housing','hk-salary-tax','hk-severance-pay','hk-stamp-duty','hk-tenancy-guard','nl-30-ruling','nl-box3-tax','nl-bruto-netto','nl-eigen-risico','nl-huurprijs','nl-hypotheek-max','nl-toeslagen-check','nl-transitie-pay','nl-zzp-tax','ch-cross-border','ch-hypothek-trag','ch-krankenkasse','ch-lohn-netto','ch-mwst-check','ch-pillar-3a','ch-quellensteuer','ch-rent-ref','es-alquiler-fianza','es-autonomo-fee','es-baja-medica','es-beckham-law','es-finiquito','es-irpf-neto','es-itp-buy','es-iva-trimestre','es-paro-check','it-cedolare-secca','it-forfettario','it-imu-calc','it-naspi-calc','it-prima-casa','it-ral-netto','it-rientro-cervelli','it-tfr-calc','nz-brightline-tax','nz-first-home','nz-gst-provisional','nz-holiday-pay','nz-paye-kiwi','nz-rental-bond','nz-super-pension','nz-working-families','br-aluguel-igpm','br-clt-vs-pj','br-decimo-terceiro','br-ferias-calc','br-fgts-saque','br-inss-irrf','br-itbi-buy','br-mei-das','br-rescisao','id-bphtb-buy','id-bpjs-net','id-lembur-calc','id-pesangon','id-pph21-ter','id-ppn-calc','id-thr-calc','id-umkm-tax','in-capital-gains','in-ctc-inhand','in-gratuity-epf','in-gst-invoice','in-hra-exempt','in-nps-ppf','in-rent-agreement','in-stamp-duty','in-tax-regime','vn-bhxh-lump','vn-gross-net'],
  writingTools: ['scratch-paper','note-paper','scrolling-text','pdf-forge','sign-local','print-sheet','doc-cam','watermark-shield','resume-craft','jp-rirekisho','text-diff','de-kuendigung','de-mietminderung','uk-flight-uk261','uk-section21-notice','uk-deposit-check','fr-preavis-lettre','tw-legal-letter','us-deposit-law','us-medbill-shield','parcel-board','spot-report','list-match','desk-stand','emboss-label','teleprompter','clapperboard','jp-noshi-guide','qr-maker','tw-traffic-settle','fr-cerfa-attestation','fr-depot-garantie','pass-forge','json-forge','mind-map','qr-studio','citation-forge','flow-chart','file-locker','free-board','kanban-board','batch-renamer','gap-checker','sketch-whiteboard','sql-sandbox','cron-craft','csv-join','hash-verify','log-lens','md-studio','pdf-to-cbz','srt-studio','table-to-csv','text-cleaner','totp-lab','regex-lab'],
  timeTools: ['sa-hijri-date','vn-trc-183day','th-visa-90day','clock','countdown','timer','focus-clock','stopwatch','simple-stopwatch','hiit-tabata','snap-urgency','life-dial','day-clock','finish-together','us-183-test','tw-roc-date','ca-pr-citizenship','jp-wareki-lens','kr-annual-leave','kr-age-man','fasting-clock','coffee-brew','sleep-cycle','trial-countdown','turn-timer','world-meet','ics-builder','leave-time','time-tracker','ch-kuendigung','it-affitto-notice','nz-healthy-homes','id-kitas-183','th-buddhist-year'],
  typingTools: ['typing-studio','typing-test-zh','typing-test-en','flash-deck','mask-study','mental-math','dictation-box','pocket-omr','zh-convert','column-math','times-grid','frac-slice','balance-beam','time-dial','net-fold','voxel-view','recorder-board','mbti-test','kana-drill','origami-fold-guide'],
  lights: ['same-frame','snap-polish','batch-pix','film-carousel','id-photo-crop','fill-light','lightbox','chat-blur','delay-mirror','swatch-fan','screen-check','neg-loupe','camera-lucida','personal-color','handsfree-log','film-lut-lab','collage-grid','device-mockup','dead-pixel','exif-stripper','pixel-sprite-pad','redaction-pen','carousel-maker','before-after-wipe','flipbook-anim','palette-extract','photo-grid-split','thumbnail-composer','favicon-forge','img-kb-fit','meme-caption','stitch-long','svg-trace','svg-trace-vector'],
  measures: ['my-poslaju-size','ph-post-size','ie-anpost-size','no-posten-size','pl-inpost-size','be-bpost-size','pt-ctt-size','mx-envio-vol','ae-epg-size','pack-list','th-post-calc','vn-post-size','se-postnord-size','at-post-paket','dk-postnord-size','sa-spl-size','find-me','clinometer','sound-meter','booth-caliper','pulse-read','meter-pair','pin-guide','screen-ruler','angle-bench','volvelle','pocket-tape','sun-compass','screw-mat','equal-tape','pan-scale','recipe-scale','jp-post-size','us-ship-box','de-pfand-porto','uk-royalmail-size','kr-delivery-box','tw-post-calc','fr-colissimo-size','ca-post-box','mic-cam-check','gamepad-check','hearing-hz','plug-voltage','room-floorplan','au-auspost-size','sg-singpost-size','hk-hkpost-calc','nl-postnl-size','ch-post-paket','es-correos-size','it-poste-size','nz-nzpost-size','br-correios-size','id-jne-vol','in-indiapost-size'],
  music: ['tempo','tuner','ear-wordle','sight-read','blind-tempo','tone-wheel','pocket-kalimba','auto-echo','beat-echo','echo-ring','pitch-snipe','audio-speed','ring-cut','chord-guitar','step-beat','audio-trim','chord-flow','lead-sheet','pod-recorder','polyrhythm-lab'],
  fun: ['big-text-board','face-to-face','remote-guide','sos-card','pill-relay','bp-logbook','cycle-private','lock-check','safe-lock-check','clear-loupe','freeze-glass','filter-tag','wash-label','shelf-pick','tw-red-envelope','pet-toxic-check','caffeine-half','gym-log','habit-grid','bp-log','skincare-routine','tarot-spread','weight-trend','laundry-care','park-pin'],
  calm: ['sound-nest','breath-halo','breath-pacer','incense-timer','sand-glass','sand-frame','ink-stone','wind-chime','warm-cup','pocket-radio','sky-swatch','music-strip','offline-answering','night-light','drinks','talisman-maker','ink-calligraphy','mood-pixels','dot-year','stretch-flow'],
  quotes: ['one-verse','world-words','letter-shards','atelier-notes','serendipity-log','mental-bullets','reframe-ask','nature-heuristics','lucky-top','door-note','prism-letter','off-duty-slip','owe-you-one','iching-coins'],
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

function directoryView(container, prefix, defaultMode, options = {}) {
  const sort = document.getElementById('sort');
  const direction = document.getElementById('direction');
  const modes = ['category','byTag','modified','created','byName','recent','favorites'];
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
  let regionalExpanded = false;
  let regionalToggle = null;
  let regionalPanel = null;
  let regionalPicker = null;
  let regionalCountry = read('regionalCountry') || '';
  let lastSearching = false;
  const regionalButtons = new Map();
  const groupMoreButtons = new Map();
  const extraRows = new Map();
  const favorites = new Set();
  const visits = new Map();
  const headings = new Map();
  for (const key of modes) sort.add(new Option('',key));

  function recordVisit(id) {
    const now = Date.now();
    visits.set(id, now);
    save('visit.'+id, String(now));
  }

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
      for (const extra of extraRows.get(id) || []) {
        const s = extra.querySelector('.star');
        if (s) {
          s.textContent = on ? '★' : '☆';
          s.setAttribute('aria-pressed',String(on));
        }
      }
      if (mode === 'favorites') {
        render();
        star.focus({preventScroll:true});
      }
    };
    function visit(event) {
      if (event.defaultPrevented || !event.target.closest('a') || event.button > 1) return;
      recordVisit(id);
    }
    row.addEventListener('click',visit);
    row.addEventListener('auxclick',visit);
  }

  const regionOrder = ['JP','US','DE','GB','KR','TW','FR','CA','AU','SG','HK','NL','CH','ES','IT','NZ','BR','ID','IN','TH','VN','MY','PH','IE','NO','SE','PL','AT','BE','PT','DK','MX','AE','SA'];
  const langRegions = {
    'zh-TW':['TW','HK'], 'zh-CN':['HK','SG','TW'], ja:['JP'], ko:['KR'],
    de:['DE','CH','AT'], fr:['FR','CH','CA','BE'], es:['ES','MX'], it:['IT','CH'],
    pt:['BR','PT'], ar:['AE','SA'], id:['ID'], hi:['IN'], bn:['IN'], th:['TH'], vi:['VN'], en:['US','GB','CA','AU','NZ','SG','IN','IE','MY','PH']
  };
  const bucket = item => item.region ? 'region_' + item.region : item.category;

  function syncRegionalDrawer(counts) {
    if (!regionalToggle || !regionalPanel) return;
    let regTotal = 0;
    const pref = langRegions[lang] || [];
    const sortedRegions = [...pref, ...regionOrder.filter(r => !pref.includes(r))];
    const availableRegions = [];
    for (const r of sortedRegions) {
      const c = counts.get('region_' + r) || 0;
      if (c > 0) {
        regTotal += c;
        availableRegions.push(r);
      }
    }
    const drawer = regionalToggle.parentElement;
    drawer.hidden = regTotal === 0;
    if (regTotal === 0) return;
    const autoExpand = Boolean(options.shouldExpandRegional?.());
    const open = autoExpand || regionalExpanded;
    regionalToggle.setAttribute('aria-expanded', String(open));
    regionalPanel.hidden = !open;
    const summaryText = options.regionalSummary
      ? options.regionalSummary(regTotal, availableRegions.length, lang)
      : `Regional (${regTotal})`;
    regionalToggle.querySelector('.regional-toggle-text').textContent = summaryText;

    const searching = Boolean(options.isSearching?.());
    if (searching && !lastSearching) {
      regionalCountry = '*';
    } else if (!searching && lastSearching && regionalCountry === '*') {
      regionalCountry = read('regionalCountry') || '';
    }
    lastSearching = searching;

    let effective = availableRegions[0];
    if (availableRegions.length > 1) {
      if (regionalCountry === '*') effective = '*';
      else if (availableRegions.includes(regionalCountry)) effective = regionalCountry;
      else effective = availableRegions[0];
    }

    if (regionalPicker) {
      regionalPicker.hidden = availableRegions.length <= 1;
      if (!regionalPicker.hidden) {
        regionalPicker.textContent = '';
        for (const r of availableRegions) {
          let btn = regionalButtons.get(r);
          if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'regional-country-btn';
            btn.dataset.region = r;
            btn.onclick = () => {
              regionalCountry = r;
              save('regionalCountry', r);
              filter();
            };
            regionalButtons.set(r, btn);
          }
          const name = options.regionLabel ? options.regionLabel(r, lang) : r;
          const cnt = counts.get('region_' + r) || 0;
          btn.setAttribute('aria-pressed', String(effective === r));
          btn.innerHTML = `<span class="region-code" dir="ltr">${r}</span> ${name} <small>${cnt}</small>`;
          regionalPicker.append(btn);
        }
        let allBtn = regionalButtons.get('*');
        if (!allBtn) {
          allBtn = document.createElement('button');
          allBtn.type = 'button';
          allBtn.className = 'regional-country-btn regional-country-all';
          allBtn.dataset.region = '*';
          allBtn.onclick = () => {
            regionalCountry = '*';
            save('regionalCountry', '*');
            filter();
          };
          regionalButtons.set('*', allBtn);
        }
        const allLabel = options.regionAllLabel ? options.regionAllLabel(lang) : 'All';
        allBtn.setAttribute('aria-pressed', String(effective === '*'));
        allBtn.innerHTML = `${allLabel} <small>${regTotal}</small>`;
        regionalPicker.append(allBtn);
      }
    }

    if (effective !== '*') {
      const activeKey = 'region_' + effective;
      for (const [key, h] of headings) {
        if (key.startsWith('region_') && key !== activeKey) h.hidden = true;
      }
      for (const item of items) {
        if (!item.row.hidden && item.region && item.region !== effective) {
          item.row.hidden = true;
        }
      }
    }
  }

  function filter() {
    const counts = new Map();
    const visibleItems = [];
    let total = 0;
    const tagOrder = options.tagOrder || [];
    for (const item of items) {
      const show = visible(item,labels[item.category]);
      item.row.hidden = !show;
      for (const extra of extraRows.get(item.id) || []) extra.hidden = !show;
      if (show) {
        total++;
        visibleItems.push(item);
        if (mode === 'byTag') {
          if (item.region) {
            const rk = 'region_' + item.region;
            counts.set(rk,(counts.get(rk)||0)+1);
          } else {
            for (const tag of item.tags || []) {
              if (tagOrder.includes(tag)) {
                const tk = 'tag_' + tag;
                counts.set(tk,(counts.get(tk)||0)+1);
              }
            }
          }
        } else {
          const key = bucket(item);
          counts.set(key,(counts.get(key)||0)+1);
        }
      }
    }
    for (const [key,h] of headings) {
      h.hidden = !counts.has(key);
      const countEl = h.querySelector('.group-count') || h.lastChild;
      countEl.textContent = counts.get(key) || 0;
      const moreBtn = groupMoreButtons.get(key);
      if (moreBtn) {
        const info = mode === 'category' ? options.categoryMore?.(key, visibleItems, lang) : null;
        moreBtn.hidden = !info || !info.count;
        if (info && info.count) moreBtn.textContent = info.label;
      }
    }
    syncRegionalDrawer(counts);
    return total;
  }

  function cloneRow(item) {
    const copy = item.row.cloneNode(true);
    copy.classList.add('listing-clone');
    const starBtn = copy.querySelector('.star');
    if (starBtn) starBtn.onclick = () => item.star.click();
    const entryLink = copy.querySelector('a.entry');
    if (entryLink) {
      for (const node of entryLink.querySelectorAll('[id]')) node.removeAttribute('id');
      entryLink.removeAttribute('aria-labelledby');
      entryLink.removeAttribute('aria-describedby');
      selectableLink(entryLink);
      guardLinkGesture(entryLink);
    }
    function visit(event) {
      if (event.defaultPrevented || !event.target.closest('a') || event.button > 1) return;
      recordVisit(item.id);
    }
    copy.addEventListener('click',visit);
    copy.addEventListener('auxclick',visit);
    options.bindClone?.(copy, item);
    let list = extraRows.get(item.id);
    if (!list) { list = []; extraRows.set(item.id, list); }
    list.push(copy);
    return copy;
  }

  function ensureRegionalDrawer() {
    if (regionalToggle && regionalPanel) return regionalToggle.parentElement;
    const regionalDrawer = document.createElement('div');
    regionalDrawer.className = 'regional-drawer';
    regionalToggle = document.createElement('button');
    regionalToggle.type = 'button';
    regionalToggle.id = 'regionalToggle';
    regionalToggle.className = 'regional-toggle';
    regionalToggle.innerHTML = '<span class="regional-chevron" aria-hidden="true">▸</span><span class="regional-toggle-text"></span>';
    regionalPanel = document.createElement('div');
    regionalPanel.className = 'regional-panel';
    regionalPicker = document.createElement('div');
    regionalPicker.id = 'regionalPicker';
    regionalPicker.className = 'regional-picker';
    regionalPicker.setAttribute('role', 'group');
    regionalPanel.append(regionalPicker);
    regionalToggle.onclick = () => {
      regionalExpanded = !regionalExpanded;
      filter();
    };
    regionalDrawer.append(regionalToggle, regionalPanel);
    return regionalDrawer;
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
    const pref = langRegions[lang] || [];
    const sortedRegions = [...pref, ...regionOrder.filter(r => !pref.includes(r))];
    function compare(a,b) {
      if (mode === 'category') {
        const rank = k => k.startsWith('region_') ? order.length + (sortedRegions.indexOf(k.slice(7)) + 1 || 99) : order.indexOf(k);
        return rank(bucket(a)) - rank(bucket(b));
      }
      if (mode === 'byName') return collator.compare(a.name(),b.name());
      if (mode === 'favorites') return Number(favorites.has(b.id))-Number(favorites.has(a.id));
      if (mode === 'recent') return (visits.get(b.id)||0)-(visits.get(a.id)||0);
      if (!a[mode] || !b[mode]) return Number(!!b[mode])-Number(!!a[mode]);
      return (a[mode]-b[mode])*(ascending?1:-1);
    }
    const fragment = document.createDocumentFragment();
    headings.clear();
    groupMoreButtons.clear();
    extraRows.clear();
    regionalToggle = null;
    regionalPanel = null;
    regionalPicker = null;
    let regionalDrawer = null;

    if (mode === 'byTag') {
      const tagOrder = options.tagOrder || [];
      const tagBuckets = new Map(tagOrder.map(t => [t, []]));
      const regionalItems = [];
      for (const item of items) {
        item.star.setAttribute('aria-label',labels.star+' · '+item.name());
        item.date.hidden = true;
        item.date.textContent = '';
        if (item.region) {
          regionalItems.push(item);
        } else {
          for (const tag of item.tags || []) {
            if (tagBuckets.has(tag)) tagBuckets.get(tag).push(item);
          }
        }
      }
      const placed = new Set();
      for (const [tag, list] of tagBuckets) {
        if (!list.length) continue;
        const key = 'tag_' + tag;
        const h = document.createElement('h2');
        h.className = 'group';
        const cnt = document.createElement('span');
        cnt.className = 'group-count';
        const headingLabel = options.tagHeading?.(tag, lang) || tag;
        h.append(headingLabel, cnt);
        headings.set(key, h);
        fragment.append(h);
        for (const item of list) {
          if (!placed.has(item.id)) {
            placed.add(item.id);
            fragment.append(item.row);
          } else {
            fragment.append(cloneRow(item));
          }
        }
      }
      if (regionalItems.length) {
        regionalItems.sort((a,b) => (sortedRegions.indexOf(a.region) + 1 || 99) - (sortedRegions.indexOf(b.region) + 1 || 99));
        regionalDrawer = ensureRegionalDrawer();
        for (const item of regionalItems) {
          const key = 'region_' + item.region;
          if (!headings.has(key)) {
            const h = document.createElement('h2');
            h.className = 'group';
            const cnt = document.createElement('span');
            cnt.className = 'group-count';
            const headingLabel = labels[key] || options.regionHeading?.(item.region, lang) || item.region;
            h.append(headingLabel, cnt);
            headings.set(key, h);
            regionalPanel.append(h);
          }
          regionalPanel.append(item.row);
        }
        fragment.append(regionalDrawer);
      }
      container.replaceChildren(fragment);
      filter();
      return;
    }

    for (const item of [...items].sort(compare)) {
      const key = bucket(item);
      const isRegional = mode === 'category' && key.startsWith('region_');
      let target = fragment;
      if (isRegional) {
        if (!regionalDrawer) regionalDrawer = ensureRegionalDrawer();
        target = regionalPanel;
      }
      if (mode === 'category' && !headings.has(key)) {
        const h = document.createElement('h2');
        h.className = 'group';
        const cnt = document.createElement('span');
        cnt.className = 'group-count';
        const headingLabel = labels[key] || (key.startsWith('region_') && options.regionHeading?.(key.slice(7), lang)) || labels.other;
        h.append(headingLabel, cnt);
        if (!isRegional && options.onSelectCategoryTag) {
          const moreBtn = document.createElement('button');
          moreBtn.type = 'button';
          moreBtn.className = 'group-more';
          moreBtn.hidden = true;
          moreBtn.onclick = () => options.onSelectCategoryTag(key);
          h.append(moreBtn);
          groupMoreButtons.set(key, moreBtn);
        }
        headings.set(key,h);
        target.append(h);
      }
      item.star.setAttribute('aria-label',labels.star+' · '+item.name());
      const stamp = dated ? item[mode] : mode==='recent' ? visits.get(item.id) : 0;
      item.date.hidden = !stamp;
      item.date.textContent = stamp ? format.format(stamp) : '';
      target.append(item.row);
    }
    if (regionalDrawer) fragment.append(regionalDrawer);
    container.replaceChildren(fragment);
    filter();
  }

  sort.onchange = () => {
    mode = sort.value;
    save('mode',mode);
    render();
    options.onModeChange?.(mode);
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
      for (const option of sort.options) option.textContent = t[option.value] || options.modeLabel?.(option.value, code) || option.value;
      render();
    },
    filter,
    getMode: () => mode,
    recordVisit
  };
}
