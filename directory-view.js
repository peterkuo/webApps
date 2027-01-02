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
  partyGames: ['rock-paper-scissors','liars-dice','dice','stage-draw','sync-check','undercover-pass','finger-roulette','tilt-charades','high-low-stage','blackbox-bomb','blind-arrow','stand-up-crowd','stage-buzzer','flip-score','bingo-cage','quiz-buzzer','split-clash','code-defuse','doodle-relay','hot-word','secret-ballot','blind-ten','stage-cue','charades-headband','coin-flip','decision-wheel','dice-tray','list-shuffle','lucky-numbers','pick-a-stick','secret-match','team-maker'],
  originalGames: ['fold-clap','brim-drop','last-sliver','daily-cut','orbit-golf','beam-daily','chroma-daily','pixel-peel','align-dial','echo-ring','table-mines'],
  puzzles: ['word-guess-daily','sudoku-zen','dodge-99','make-ten','block-zen','one-stroke','ray-mirror','sand-sort','slide-wood','schulte-chain','brain-pulse','still-here','block-blast-zen','nonogram-picross','water-sort-zen','mahjong-solitaire','minesweeper-pro'],
  retroGames: ['lane-rush','fib-slide','twin-drop','vector-swarm','mono-drop','grid-snake','bounce-grid','mini-sokoban','shaft-99','cross-beat','color-collapse','lights-out','pipe-panic','pocket-rings','last-train','pinball-line','lcd-beat','breakfast-rush','salvo-dos','six-frames','goldfish-net','defrag-98','pocket-pet','critter-swap','tile-2048','gold-claw','bubble-pop','slime-volley','tank-bastion','sky-raider','side-viper','pong-72','star-rocks','maze-chomp','barrel-climb','dig-tunnel','bomb-grid','duck-target','jump-world','missile-guard','simon-tone','whack-mole','wire-loop','pixel-fighter','bubble-trap','lunar-pad','centi-grid','qbert-hop','excite-hill','rope-swing','retro-pairs','pixel-rpg','street-brawl','line-claim','air-hockey','mini-town','taiko-tap','topdown-quest'],
  mathTools: ['at-kuendigung','ae-vat-corp','sa-nitaqat-calc','se-pantbrev-lagfart','se-rot-rut','ie-redundancy-pay','ie-stamp-htb','ie-vrt-import','se-moms-calc','be-vakantiegeld','pt-imt-buy','mx-isr-neto','mx-iva-retencion','at-svs-epu','be-atn-car','be-bruto-netto','be-registratie','be-kadastraal-ov','at-nova-car','ae-dld-buy','rebalance-calc','my-ea-ot-leave','my-roadtax-calc','my-stamp-rpgt','my-sst-invoice','my-dsr-loan','ie-paye-usc','ph-13th-separation','ph-bir-8pct','ph-cgt-dst','ph-ot-nightdiff','ph-pagibig-loan','ph-train-net','ie-cgt-exit','ie-rtb-rent','se-isk-skatt','se-semester-pay','se-uppsagning','no-formuesskatt','no-oppsigelse','no-skatt-netto','no-sykepenger','pl-ikze-ike','pl-vat-split','pl-l4-chorobowe','pl-wypowiedzenie','at-familienbonus','at-miet-kaution','pl-zus-ulga','be-huur-index','be-btw-freelance','se-vab-sjuklon','pt-arrendamento','pt-irs-netto','pt-imi-calc','pt-recibos-verdes','dk-bolig-skat','dk-feriepenge','dk-forskerordning','dk-leje-depositum','dk-opsigelse','mx-finiquito','mx-resico-tax','pt-mais-valias','mx-infonavit-pts','mx-ptu-calc','ae-ejari-chiller','ae-golden-visa','ae-iloe-salary','ae-ot-leave','ae-rera-rent','mx-uma-convert','sa-ejar-rent','sa-eosb-calc','sa-gosi-salary','sa-ot-leave','sa-zakat-cit','se-bolan-amortering','dk-lon-netto','my-epf-pcb','pl-pit-netto','se-lone-netto','vn-pit-refund','vn-property-fee','vn-tet-bonus','vn-vat-invoice','th-income-tax','th-land-transfer','th-ot-calc','th-rental-law','th-severance-pay','th-sso-salary','th-vat-wht','vn-ot-calc','vn-severance-pay','my-income-tax','my-tenancy-stamp','my-zakat-rebate','ph-rent-control','ph-retirement-ra7641','ie-bik-car','ie-pension-relief','ie-vat-split','ph-vat-ewt','no-feriepenger','no-ask-skatt','no-bolig-doc','no-elbil-mva','no-mva-enk','pl-uop-vs-b2b','pl-najem-ryczalt','pl-pcc-buy','at-brutto-netto','at-abfertigung','at-kaufnebenkosten','at-pendlerpauschale','be-opzeg-notice','be-ecocheque-meal','pt-nhr-ifici','pt-iva-calc','pt-rescisao-calc','dk-aktieskat','dk-korselsfradrag','dk-moms-freelance','mx-aguinaldo-vac','mx-isai-buy','ae-gratuity-eos','ae-traffic-salik','sa-iqama-fees','sa-rett-vat','calculator','simple-calculator','counter','trip-tax','bill-split','rent-power','fire-planner','mortgage-lab','tax-radar','labor-receipt','cart-split','jp-invoice-calc','jp-rent-audit','jp-taikyo-check','jp-income-wall','jp-furusato','jp-med-cap','us-plan-showdown','us-ss-breakeven','us-mileage-log','us-1099-tax','us-ot-audit','us-w2-vs-1099','de-sepa-qr','de-nebenkosten-check','de-kleinunternehmer','de-minijob-midijob','de-elterngeld','de-steuerklasse','de-rundfunk-check','uk-100k-trap','uk-sdlt-calc','uk-ir35-rate','uk-student-loan','uk-state-pension-ni','uk-isa-split','kr-card-25','kr-salary-net','kr-brokerage-fee','kr-jeonse-guard','kr-severance-calc','kr-wolse-convert','kr-gift-tax','tw-labor-audit','fr-rupture-conv','change-tray','quick-quote','secret-scale','tw-car-tax','tw-house-closing','tw-income-tax','tw-nhi-family','fr-auto-entrepreneur','fr-brut-net','fr-frais-km','fr-frais-notaire','fr-quotient-familial','unit-price-pk','ca-ccb-check','ca-cpp-oas','ca-gst-hst','ca-land-transfer','ca-prov-tax','ca-rent-increase','ca-rrsp-tfsa','ca-t2125-home','buy-vs-rent','compound-lab','discount-stack','ledger-lite','graph-calc','oven-convert','fx-pocket-cheat','sub-radar','tdee-macro','plate-calc','recipe-scaler','au-bond-notice','au-hecs-help','au-leave-loading','au-medicare-mls','au-abn-bas','au-negative-gear','au-redundancy-pay','au-stamp-duty','au-super-tax','sg-absd-stamp','sg-bto-grant','sg-cdc-gst','sg-coe-parf','sg-compass-check','sg-cpf-split','sg-income-tax','sg-mom-notice','sg-tenancy-stamp','hk-freelance-tax','hk-gov-rates','hk-mortgage-stress','hk-mpf-offset','hk-public-housing','hk-salary-tax','hk-severance-pay','hk-stamp-duty','hk-tenancy-guard','nl-30-ruling','nl-box3-tax','nl-bruto-netto','nl-eigen-risico','nl-huurprijs','nl-hypotheek-max','nl-toeslagen-check','nl-transitie-pay','nl-zzp-tax','ch-cross-border','ch-hypothek-trag','ch-krankenkasse','ch-lohn-netto','ch-mwst-check','ch-pillar-3a','ch-quellensteuer','ch-rent-ref','es-alquiler-fianza','es-autonomo-fee','es-baja-medica','es-beckham-law','es-finiquito','es-irpf-neto','es-itp-buy','es-iva-trimestre','es-paro-check','it-cedolare-secca','it-forfettario','it-imu-calc','it-naspi-calc','it-prima-casa','it-ral-netto','it-rientro-cervelli','it-tfr-calc','nz-brightline-tax','nz-first-home','nz-gst-provisional','nz-holiday-pay','nz-paye-kiwi','nz-rental-bond','nz-super-pension','nz-working-families','br-aluguel-igpm','br-clt-vs-pj','br-decimo-terceiro','br-ferias-calc','br-fgts-saque','br-inss-irrf','br-itbi-buy','br-mei-das','br-rescisao','id-bphtb-buy','id-bpjs-net','id-lembur-calc','id-pesangon','id-pph21-ter','id-ppn-calc','id-thr-calc','id-umkm-tax','in-capital-gains','in-ctc-inhand','in-gratuity-epf','in-gst-invoice','in-hra-exempt','in-nps-ppf','in-rent-agreement','in-stamp-duty','in-tax-regime','vn-bhxh-lump','vn-gross-net','apr-lab','energy-lab','random-number','real-hourly','tw-crossborder-duty','uk-child-benefit-charge','ae-customs-import','br-remessa-conforme','ch-einkaufszoll','ch-paket-zoll','id-import-parcel','in-customs-baggage','kr-overseas-duty','mx-importacion-express','my-lvg-import','ph-boc-import','sa-import-duty','th-import-duty','us-aca-cliff','vn-import-parcel','salary-offer','cashflow-calendar','debt-payoff','uk-iht-inheritance','au-payg-net','ca-grocery-cwb','ch-ahv-13','fr-prime-activite','hk-working-family','ie-myfuturefund','in-freelance-presumptive','jp-tedori-calc','nz-pie-fif-tax','th-sso-pension','uk-paye-net','uk-universal-credit','at-familienbeihilfe','au-novated-ev','br-renda-fixa-cdb-lci','de-erbschaftsteuer'],
  writingTools: ['scratch-paper','note-paper','scrolling-text','pdf-forge','sign-local','print-sheet','doc-cam','watermark-shield','resume-craft','jp-rirekisho','text-diff','de-kuendigung','de-mietminderung','uk-flight-uk261','uk-section21-notice','uk-deposit-check','fr-preavis-lettre','tw-legal-letter','us-deposit-law','us-medbill-shield','parcel-board','spot-report','list-match','desk-stand','emboss-label','teleprompter','clapperboard','jp-noshi-guide','qr-maker','tw-traffic-settle','fr-cerfa-attestation','fr-depot-garantie','pass-forge','json-forge','mind-map','qr-studio','citation-forge','flow-chart','file-locker','free-board','kanban-board','batch-renamer','gap-checker','sketch-whiteboard','sql-sandbox','cron-craft','csv-join','hash-verify','log-lens','md-studio','pdf-to-cbz','srt-studio','table-to-csv','text-cleaner','totp-lab','regex-lab','fair-sample','id-forge','au-parental-pay','ie-maternity-benefit','dk-dagpenge','es-subsidio-sepe','pl-bezrobotny','pt-subsidio-desemprego','ae-maternity-sick','be-ouderschapsverlof','ca-ei-parental','ch-mutterschaft-eo','de-alg1','dk-barsel-plan','es-permiso-nacimiento','it-congedo-parentale','jp-childcare-benefit','kr-parental-leave','nl-ouderschapsverlof','no-foreldrepenger','nz-parental-pay','ph-sss-maternity','pl-macierzynski','pt-licenca-parental','sa-maternity-sick','se-foraldrapenning','sg-shared-parental','th-maternity-child','tw-childcare-subsidy','uk-maternity-pay','uk-ssp','us-ca-paid-leave','us-ca-unemployment','vn-maternity-bhxh','au-rent-assistance','au-retail-award','ca-on-overtime','hk-fdh-helper','mx-horas-extra','nz-accommodation-js','nz-public-holiday','ph-minwage-audit','pl-dodatek-mieszkanie','uk-carer-earnings','at-geringfuegig-kombi','at-wohnbeihilfe-wien','be-capaciteitstarief','be-eindejaarspremie','be-zonnepanelen','br-conta-luz','br-horas-extras-dsr','ch-betreuungsurlaub','de-brutto-netto','de-pv-eeg','de-wohngeld','dk-boligstoette'],
  timeTools: ['sa-hijri-date','vn-trc-183day','th-visa-90day','clock','countdown','timer','focus-clock','stopwatch','simple-stopwatch','hiit-tabata','snap-urgency','life-dial','day-clock','finish-together','us-183-test','tw-roc-date','ca-pr-citizenship','jp-wareki-lens','kr-annual-leave','kr-age-man','fasting-clock','coffee-brew','sleep-cycle','trial-countdown','turn-timer','world-meet','ics-builder','leave-time','time-tracker','ch-kuendigung','it-affitto-notice','nz-healthy-homes','id-kitas-183','th-buddhist-year'],
  typingTools: ['typing-studio','typing-test-zh','typing-test-en','flash-deck','mask-study','mental-math','dictation-box','pocket-omr','zh-convert','column-math','times-grid','frac-slice','balance-beam','time-dial','net-fold','voxel-view','recorder-board','mbti-test','kana-drill','origami-fold-guide','probability-lab','seat-draw'],
  lights: ['same-frame','snap-polish','batch-pix','film-carousel','id-photo-crop','fill-light','lightbox','chat-blur','delay-mirror','swatch-fan','screen-check','neg-loupe','camera-lucida','personal-color','handsfree-log','film-lut-lab','collage-grid','device-mockup','dead-pixel','exif-stripper','pixel-sprite-pad','redaction-pen','carousel-maker','before-after-wipe','flipbook-anim','palette-extract','photo-grid-split','thumbnail-composer','favicon-forge','img-kb-fit','meme-caption','stitch-long','svg-trace','svg-trace-vector'],
  measures: ['my-poslaju-size','ph-post-size','ie-anpost-size','no-posten-size','pl-inpost-size','be-bpost-size','pt-ctt-size','mx-envio-vol','ae-epg-size','pack-list','th-post-calc','vn-post-size','se-postnord-size','at-post-paket','dk-postnord-size','sa-spl-size','find-me','clinometer','sound-meter','booth-caliper','pulse-read','meter-pair','pin-guide','screen-ruler','angle-bench','volvelle','pocket-tape','sun-compass','screw-mat','equal-tape','pan-scale','recipe-scale','jp-post-size','us-ship-box','de-pfand-porto','uk-royalmail-size','kr-delivery-box','tw-post-calc','fr-colissimo-size','ca-post-box','mic-cam-check','gamepad-check','hearing-hz','plug-voltage','room-floorplan','au-auspost-size','sg-singpost-size','hk-hkpost-calc','nl-postnl-size','ch-post-paket','es-correos-size','it-poste-size','nz-nzpost-size','br-correios-size','id-jne-vol','in-indiapost-size','au-import-gst','be-import-bpost','ca-cbbsa-customs'],
  music: ['tempo','tuner','ear-wordle','sight-read','blind-tempo','tone-wheel','pocket-kalimba','auto-echo','beat-echo','pitch-snipe','audio-speed','ring-cut','chord-guitar','step-beat','audio-trim','chord-flow','lead-sheet','pod-recorder','polyrhythm-lab','harmonic-lab','scale-keys','chord-ear','interval-ear','mode-palette','melody-dictation'],
  fun: ['big-text-board','face-to-face','remote-guide','sos-card','pill-relay','bp-logbook','cycle-private','lock-check','safe-lock-check','clear-loupe','freeze-glass','filter-tag','wash-label','shelf-pick','tw-red-envelope','pet-toxic-check','caffeine-half','gym-log','habit-grid','bp-log','skincare-routine','tarot-spread','weight-trend','laundry-care','park-pin','de-deutschlandticket','random-date','be-flex-train','br-vale-transporte','es-abono-unico','id-jak-transit','no-ruter-reis','nz-at-hop-cap','pl-bilet-miejski','in-delhi-metro','it-atm-milano','mx-metrobus','my-my50-pass','ph-lrt-mrt-fare','pt-passe-verde','sa-riyadh-pass','se-sl-kort','th-bts-mrt-pass','vn-metro-pass','au-ccs-cost','au-solar-dmo','hk-electric-bill','ie-smart-energy','nz-power-plan','uk-energy-cap','uk-taxfree-childcare','us-ca-power-tou','hk-medical-cap','ie-drug-cap','ie-ncs-childcare','at-strom-snap','ch-strom-gemeinde','id-pln-token','jp-electricity-tier','kr-kepco-bill','my-tnb-bill','nl-energie-dynamisch','th-power-ft','vn-evn-bill','at-kinderbetreuungsgeld','at-rezeptgebuehr','be-kinderopvang','be-maximumfactuur','ca-cwelcc-childcare','ca-dental-gap','ch-ipv-praemien','ch-kita-subvention','de-zuzahlung','dk-friplads','dk-medicintilskud','es-copago-farmacia','es-luz-2td','es-maternidad-guarderia','fr-cmg-garde','fr-remboursement-sante','in-pmjay-cover','it-bonus-nido','it-luce-fasce','kr-idolbom-cost','no-barnehage','no-frikort','nz-familyboost','ph-philhealth-gap','pl-aktywny-rodzic','pt-luz-potencia','sa-electricity','sa-medical-copay','se-kvartspris','se-lakemedel','se-maxtaxa','se-tandvard','sg-medishield-gap','vn-bhyt-cap','shortcuts','ae-dewa-bill','ae-nol-pass','fr-navigo','ie-leap-taxsaver','nl-ns-dal','ch-halbtax-plus','dk-pendler20','sport-muscle-map','be-groeipakket','hk-care-voucher','in-medicine-ceiling','jp-hoken-retire','mx-imss-familia','nl-zonnepanelen','vn-bhyt-family','at-pflegegeld','au-aged-care','au-flight-consumer','be-flight-eu261','br-bolsa-familia','br-cartao-rotativo','ca-flight-appr','ca-resp-grant','ch-flight-eu261','de-flight-eu261','de-kinderzuschlag','de-pflege-kombi','dk-flight-eu261','dk-storebaelt'],
  calm: ['sound-nest','breath-halo','breath-pacer','incense-timer','sand-glass','sand-frame','ink-stone','wind-chime','warm-cup','pocket-radio','sky-swatch','music-strip','offline-answering','night-light','drinks','talisman-maker','ink-calligraphy','mood-pixels','dot-year','stretch-flow','chaos-pendulum','gilt-steed','hourglass','liquid-hourglass','newton-cradle','oil-drop','prayer-wheel','swinging-sticks','tensegrity-table','optical-prism'],
  quotes: ['one-verse','world-words','letter-shards','atelier-notes','serendipity-log','mental-bullets','reframe-ask','nature-heuristics','lucky-top','door-note','prism-letter','off-duty-slip','owe-you-one','iching-coins','attachment-style','rest-deficit','money-script'],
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

// Browsing order only. Keep directoryGroups for legacy metadata and About.
const browseGroups = {
  board: 'xiangqi xiangqi-master xiangqi-brilliant chess chess-master chess-brilliant shogi shogi-master shogi-brilliant dark-chess go-9x9 go-9x9-master go-9x9-brilliant go-19x19 go-19x19-master go-19x19-brilliant othello othello-master othello-brilliant gomoku gomoku-master gomoku-brilliant connect-four ultimate-ttt hex hex-master hex-brilliant dots-and-boxes dots-and-boxes-brilliant checkers checkers-brilliant draughts draughts-master draughts-brilliant chinese-checkers backgammon backgammon-master mancala nine-mens-morris quoridor quoridor-brilliant hive hive-brilliant amazons quarto stratego battleship chess-clock'.split(' '),
  mahjong: 'taiwan-mahjong hongkong-mahjong riichi-mahjong sichuan-mahjong mcr-mahjong'.split(' '),
  cards: 'big-two daifugo dou-dizhu pick-red chinese-poker tractor texas-holdem omaha five-card-draw five-card-stud teen-patti blackjack ten-and-half chip-tray bridge spades hearts oh-hell euchre belote skat durak gin-rummy rummy-500 canasta cribbage sevens ninety-nine twenty-four cheat old-maid color-wild crazy-eights solitaire solitaire-klondike spider-solitaire freecell pyramid-solitaire tripeaks-solitaire'.split(' '),
  puzzle: 'chroma-daily word-guess-daily beam-daily daily-cut sudoku-zen nonogram-picross table-mines minesweeper-pro mahjong-solitaire brain-pulse make-ten schulte-chain one-stroke ray-mirror align-dial fold-clap slide-wood block-zen block-blast-zen sand-sort water-sort-zen pixel-peel still-here dodge-99 brim-drop last-sliver orbit-golf'.split(' '),
  retroGames: 'lane-rush fib-slide twin-drop vector-swarm mono-drop grid-snake bounce-grid mini-sokoban mini-town shaft-99 cross-beat color-collapse lights-out pipe-panic pocket-rings pocket-pet last-train pinball-line lcd-beat breakfast-rush salvo-dos six-frames goldfish-net defrag-98 critter-swap tile-2048 gold-claw bubble-pop bubble-trap slime-volley tank-bastion sky-raider side-viper pong-72 star-rocks maze-chomp barrel-climb dig-tunnel bomb-grid duck-target jump-world missile-guard simon-tone whack-mole wire-loop pixel-fighter pixel-rpg lunar-pad centi-grid qbert-hop excite-hill rope-swing retro-pairs street-brawl line-claim air-hockey taiko-tap topdown-quest'.split(' '),
  party: 'dice dice-tray liars-dice rock-paper-scissors finger-roulette blind-arrow stand-up-crowd stage-draw bingo-cage secret-ballot secret-match undercover-pass hot-word tilt-charades charades-headband doodle-relay high-low-stage split-clash blackbox-bomb code-defuse blind-ten sync-check stage-cue stage-buzzer quiz-buzzer flip-score coin-flip decision-wheel list-shuffle lucky-numbers pick-a-stick team-maker'.split(' '),
  typing: 'typing-studio typing-test-zh typing-test-en zh-convert kana-drill dictation-box'.split(' '),
  study: 'mental-math column-math times-grid frac-slice balance-beam time-dial net-fold voxel-view origami-fold-guide flash-deck mask-study pocket-omr probability-lab seat-draw'.split(' '),
  music: 'tempo blind-tempo step-beat beat-echo polyrhythm-lab tuner harmonic-lab pitch-snipe interval-ear ear-wordle chord-ear auto-echo melody-dictation echo-ring sight-read scale-keys tone-wheel mode-palette chord-guitar chord-flow lead-sheet pocket-kalimba recorder-board pod-recorder audio-speed audio-trim ring-cut'.split(' '),
  photo: 'fill-light lightbox neg-loupe personal-color swatch-fan palette-extract same-frame delay-mirror handsfree-log camera-lucida clapperboard film-carousel film-lut-lab snap-polish batch-pix id-photo-crop img-kb-fit chat-blur redaction-pen exif-stripper watermark-shield collage-grid stitch-long photo-grid-split carousel-maker before-after-wipe thumbnail-composer meme-caption device-mockup pixel-sprite-pad flipbook-anim svg-trace svg-trace-vector favicon-forge srt-studio'.split(' '),
  notes: 'note-paper scratch-paper free-board sketch-whiteboard mind-map flow-chart kanban-board habit-grid spot-report'.split(' '),
  pdf: 'pdf-forge pdf-to-cbz sign-local print-sheet resume-craft citation-forge md-studio text-cleaner text-diff list-match gap-checker batch-renamer emboss-label'.split(' '),
  present: 'scrolling-text big-text-board face-to-face teleprompter doc-cam desk-stand qr-maker qr-studio'.split(' '),
  data: 'table-to-csv csv-join sql-sandbox json-forge regex-lab log-lens cron-craft fair-sample id-forge'.split(' '),
  security: 'pass-forge totp-lab file-locker hash-verify'.split(' '),
  time: 'clock day-clock life-dial stopwatch simple-stopwatch timer countdown turn-timer hiit-tabata coffee-brew fasting-clock sleep-cycle'.split(' '),
  plan: 'focus-clock time-tracker finish-together world-meet ics-builder leave-time trial-countdown snap-urgency'.split(' '),
  measure: 'screen-ruler pocket-tape equal-tape booth-caliper meter-pair pan-scale angle-bench clinometer pin-guide screw-mat room-floorplan volvelle sun-compass sound-meter mic-cam-check gamepad-check screen-check dead-pixel'.split(' '),
  utility: 'find-me park-pin pack-list plug-voltage parcel-board shelf-pick filter-tag wash-label laundry-care lock-check safe-lock-check pet-toxic-check freeze-glass random-date shortcuts'.split(' '),
  care: 'sos-card remote-guide clear-loupe hearing-hz pill-relay pulse-read bp-log bp-logbook cycle-private skincare-routine caffeine-half tdee-macro weight-trend gym-log sport-muscle-map plate-calc stretch-flow'.split(' '),
  calm: 'breath-halo breath-pacer sound-nest wind-chime pocket-radio music-strip night-light incense-timer sand-glass sand-frame ink-stone ink-calligraphy sky-swatch dot-year mood-pixels warm-cup drinks offline-answering chaos-pendulum gilt-steed hourglass liquid-hourglass newton-cradle optical-prism tensegrity-table oil-drop prayer-wheel swinging-sticks'.split(' '),
  quotes: 'one-verse world-words letter-shards prism-letter atelier-notes nature-heuristics serendipity-log mental-bullets reframe-ask off-duty-slip door-note mbti-test attachment-style money-script rest-deficit tarot-spread iching-coins lucky-top talisman-maker'.split(' '),
  calc: 'calculator simple-calculator graph-calc counter secret-scale recipe-scale recipe-scaler oven-convert unit-price-pk discount-stack cart-split bill-split owe-you-one change-tray quick-quote trip-tax fx-pocket-cheat energy-lab random-number'.split(' '),
  finance: 'ledger-lite sub-radar mortgage-lab buy-vs-rent compound-lab fire-planner rebalance-calc apr-lab real-hourly salary-offer cashflow-calendar debt-payoff'.split(' '),
  region_TW: 'labor-receipt tw-labor-audit tw-income-tax tax-radar tw-nhi-family rent-power tw-house-closing tw-car-tax tw-crossborder-duty tw-red-envelope tw-post-calc tw-roc-date tw-legal-letter tw-traffic-settle tw-childcare-subsidy'.split(' '),
  region_JP: 'jp-income-wall jp-tedori-calc jp-furusato jp-invoice-calc jp-rirekisho jp-childcare-benefit jp-wareki-lens jp-rent-audit jp-taikyo-check jp-post-size jp-med-cap jp-hoken-retire jp-noshi-guide jp-electricity-tier'.split(' '),
  region_US: 'us-w2-vs-1099 us-ot-audit us-1099-tax us-183-test us-mileage-log us-ss-breakeven us-plan-showdown us-medbill-shield us-deposit-law us-ship-box us-ca-power-tou us-aca-cliff us-ca-paid-leave us-ca-unemployment'.split(' '),
  region_DE: 'de-minijob-midijob de-steuerklasse de-alg1 de-brutto-netto de-erbschaftsteuer de-kleinunternehmer de-elterngeld de-zuzahlung de-pflege-kombi de-deutschlandticket de-flight-eu261 de-kuendigung de-mietminderung de-nebenkosten-check de-rundfunk-check de-pv-eeg de-wohngeld de-sepa-qr de-kinderzuschlag de-pfand-porto'.split(' '),
  region_GB: 'uk-ir35-rate uk-paye-net uk-universal-credit uk-100k-trap uk-child-benefit-charge uk-energy-cap uk-taxfree-childcare uk-iht-inheritance uk-state-pension-ni uk-isa-split uk-student-loan uk-section21-notice uk-deposit-check uk-sdlt-calc uk-flight-uk261 uk-royalmail-size uk-maternity-pay uk-ssp uk-carer-earnings'.split(' '),
  region_FR: 'fr-brut-net fr-prime-activite fr-rupture-conv fr-auto-entrepreneur fr-frais-km fr-quotient-familial fr-remboursement-sante fr-preavis-lettre fr-depot-garantie fr-frais-notaire fr-colissimo-size fr-cerfa-attestation fr-cmg-garde fr-navigo'.split(' '),
  region_CA: 'ca-ei-parental ca-on-overtime ca-prov-tax ca-t2125-home ca-land-transfer ca-cpp-oas ca-rrsp-tfsa ca-ccb-check ca-dental-gap ca-rent-increase ca-flight-appr ca-post-box ca-cbbsa-customs ca-gst-hst ca-pr-citizenship ca-cwelcc-childcare ca-resp-grant ca-grocery-cwb'.split(' '),
  region_KR: 'kr-salary-net kr-annual-leave kr-severance-calc kr-parental-leave kr-card-25 kr-gift-tax kr-overseas-duty kr-jeonse-guard kr-wolse-convert kr-brokerage-fee kr-delivery-box kr-age-man kr-kepco-bill kr-idolbom-cost'.split(' '),
  region_AU: 'au-leave-loading au-payg-net au-redundancy-pay au-parental-pay au-retail-award au-abn-bas au-super-tax au-hecs-help au-medicare-mls au-aged-care au-bond-notice au-rent-assistance au-negative-gear au-stamp-duty au-flight-consumer au-auspost-size au-import-gst au-ccs-cost au-novated-ev au-solar-dmo'.split(' '),
  region_SG: 'sg-compass-check sg-mom-notice sg-income-tax sg-cdc-gst sg-cpf-split sg-tenancy-stamp sg-bto-grant sg-absd-stamp sg-coe-parf sg-singpost-size sg-medishield-gap sg-shared-parental'.split(' '),
  region_HK: 'hk-salary-tax hk-working-family hk-severance-pay hk-mpf-offset hk-fdh-helper hk-freelance-tax hk-tenancy-guard hk-public-housing hk-medical-cap hk-care-voucher hk-mortgage-stress hk-stamp-duty hk-gov-rates hk-hkpost-calc hk-electric-bill'.split(' '),
  region_NL: 'nl-bruto-netto nl-transitie-pay nl-ouderschapsverlof nl-30-ruling nl-zzp-tax nl-box3-tax nl-eigen-risico nl-toeslagen-check nl-huurprijs nl-hypotheek-max nl-postnl-size nl-energie-dynamisch nl-zonnepanelen nl-ns-dal'.split(' '),
  region_CH: 'ch-lohn-netto ch-ahv-13 ch-post-paket ch-cross-border ch-mwst-check ch-pillar-3a ch-krankenkasse ch-ipv-praemien ch-kuendigung ch-mutterschaft-eo ch-betreuungsurlaub ch-rent-ref ch-hypothek-trag ch-quellensteuer ch-einkaufszoll ch-strom-gemeinde ch-kita-subvention ch-paket-zoll ch-halbtax-plus ch-flight-eu261'.split(' '),
  region_ES: 'es-irpf-neto es-baja-medica es-finiquito es-paro-check es-copago-farmacia es-subsidio-sepe es-permiso-nacimiento es-beckham-law es-autonomo-fee es-iva-trimestre es-alquiler-fianza es-itp-buy es-abono-unico es-correos-size es-luz-2td es-maternidad-guarderia'.split(' '),
  region_IT: 'it-ral-netto it-tfr-calc it-naspi-calc it-congedo-parentale it-rientro-cervelli it-forfettario it-affitto-notice it-cedolare-secca it-prima-casa it-imu-calc it-atm-milano it-poste-size it-bonus-nido it-luce-fasce'.split(' '),
  region_NZ: 'nz-paye-kiwi nz-holiday-pay nz-parental-pay nz-public-holiday nz-gst-provisional nz-super-pension nz-working-families nz-rental-bond nz-healthy-homes nz-accommodation-js nz-first-home nz-brightline-tax nz-at-hop-cap nz-nzpost-size nz-power-plan nz-familyboost nz-pie-fif-tax'.split(' '),
  region_BR: 'br-clt-vs-pj br-decimo-terceiro br-ferias-calc br-rescisao br-horas-extras-dsr br-inss-irrf br-remessa-conforme br-renda-fixa-cdb-lci br-mei-das br-fgts-saque br-aluguel-igpm br-conta-luz br-itbi-buy br-vale-transporte br-correios-size br-bolsa-familia br-cartao-rotativo'.split(' '),
  region_ID: 'id-bpjs-net id-lembur-calc id-thr-calc id-pesangon id-pph21-ter id-import-parcel id-ppn-calc id-umkm-tax id-bphtb-buy id-jak-transit id-jne-vol id-kitas-183 id-pln-token'.split(' '),
  region_IN: 'in-ctc-inhand in-gratuity-epf in-tax-regime in-hra-exempt in-gst-invoice in-capital-gains in-customs-baggage in-freelance-presumptive in-nps-ppf in-rent-agreement in-stamp-duty in-pmjay-cover in-medicine-ceiling in-delhi-metro in-indiapost-size'.split(' '),
  region_TH: 'th-sso-salary th-ot-calc th-sso-pension th-severance-pay th-income-tax th-vat-wht th-rental-law th-land-transfer th-bts-mrt-pass th-post-calc th-visa-90day th-buddhist-year th-power-ft th-import-duty th-maternity-child'.split(' '),
  region_VN: 'vn-gross-net vn-ot-calc vn-tet-bonus vn-severance-pay vn-bhxh-lump vn-pit-refund vn-vat-invoice vn-property-fee vn-metro-pass vn-post-size vn-trc-183day vn-evn-bill vn-bhyt-cap vn-import-parcel vn-maternity-bhxh vn-bhyt-family'.split(' '),
  region_MY: 'my-epf-pcb my-ea-ot-leave my-income-tax my-zakat-rebate my-lvg-import my-sst-invoice my-tenancy-stamp my-dsr-loan my-stamp-rpgt my-roadtax-calc my-my50-pass my-poslaju-size my-tnb-bill'.split(' '),
  region_PH: 'ph-train-net ph-ot-nightdiff ph-13th-separation ph-retirement-ra7641 ph-sss-maternity ph-minwage-audit ph-boc-import ph-bir-8pct ph-vat-ewt ph-rent-control ph-pagibig-loan ph-cgt-dst ph-philhealth-gap ph-lrt-mrt-fare ph-post-size'.split(' '),
  region_IE: 'ie-paye-usc ie-bik-car ie-myfuturefund ie-redundancy-pay ie-maternity-benefit ie-pension-relief ie-cgt-exit ie-vat-split ie-rtb-rent ie-stamp-htb ie-drug-cap ie-vrt-import ie-anpost-size ie-smart-energy ie-ncs-childcare ie-leap-taxsaver'.split(' '),
  region_NO: 'no-skatt-netto no-feriepenger no-sykepenger no-frikort no-oppsigelse no-foreldrepenger no-mva-enk no-formuesskatt no-ask-skatt no-bolig-doc no-elbil-mva no-ruter-reis no-posten-size no-barnehage'.split(' '),
  region_SE: 'se-lone-netto se-semester-pay se-vab-sjuklon se-uppsagning se-moms-calc se-isk-skatt se-bolan-amortering se-pantbrev-lagfart se-rot-rut se-sl-kort se-postnord-size se-foraldrapenning se-kvartspris se-lakemedel se-maxtaxa se-tandvard'.split(' '),
  region_PL: 'pl-pit-netto pl-uop-vs-b2b pl-l4-chorobowe pl-wypowiedzenie pl-bezrobotny pl-macierzynski pl-zus-ulga pl-vat-split pl-ikze-ike pl-najem-ryczalt pl-dodatek-mieszkanie pl-pcc-buy pl-bilet-miejski pl-inpost-size pl-aktywny-rodzic'.split(' '),
  region_AT: 'at-brutto-netto at-pendlerpauschale at-abfertigung at-kuendigung at-geringfuegig-kombi at-svs-epu at-familienbonus at-rezeptgebuehr at-pflegegeld at-miet-kaution at-wohnbeihilfe-wien at-kaufnebenkosten at-nova-car at-post-paket at-strom-snap at-kinderbetreuungsgeld at-familienbeihilfe'.split(' '),
  region_BE: 'be-bruto-netto be-ecocheque-meal be-atn-car be-maximumfactuur be-flex-train be-flight-eu261 be-vakantiegeld be-opzeg-notice be-ouderschapsverlof be-eindejaarspremie be-btw-freelance be-huur-index be-capaciteitstarief be-zonnepanelen be-registratie be-kadastraal-ov be-bpost-size be-import-bpost be-kinderopvang be-groeipakket'.split(' '),
  region_PT: 'pt-irs-netto pt-rescisao-calc pt-subsidio-desemprego pt-licenca-parental pt-nhr-ifici pt-recibos-verdes pt-iva-calc pt-mais-valias pt-arrendamento pt-imt-buy pt-imi-calc pt-passe-verde pt-ctt-size pt-luz-potencia'.split(' '),
  region_DK: 'dk-lon-netto dk-feriepenge dk-opsigelse dk-dagpenge dk-barsel-plan dk-korselsfradrag dk-forskerordning dk-moms-freelance dk-aktieskat dk-leje-depositum dk-boligstoette dk-bolig-skat dk-medicintilskud dk-postnord-size dk-friplads dk-pendler20 dk-flight-eu261 dk-storebaelt'.split(' '),
  region_MX: 'mx-isr-neto mx-aguinaldo-vac mx-ptu-calc mx-finiquito mx-horas-extra mx-importacion-express mx-resico-tax mx-iva-retencion mx-infonavit-pts mx-isai-buy mx-imss-familia mx-metrobus mx-envio-vol mx-uma-convert'.split(' '),
  region_AE: 'ae-iloe-salary ae-ot-leave ae-gratuity-eos ae-maternity-sick ae-customs-import ae-vat-corp ae-ejari-chiller ae-rera-rent ae-dld-buy ae-traffic-salik ae-epg-size ae-golden-visa ae-dewa-bill ae-nol-pass'.split(' '),
  region_SA: 'sa-gosi-salary sa-ot-leave sa-eosb-calc sa-nitaqat-calc sa-import-duty sa-zakat-cit sa-ejar-rent sa-rett-vat sa-riyadh-pass sa-spl-size sa-iqama-fees sa-hijri-date sa-electricity sa-maternity-sick sa-medical-copay'.split(' '),
};
const browseIndex = new Map(Object.entries(browseGroups).flatMap(([key,list]) =>
  list.map((id,index) => [id,{key,index}])));
const browseLabelKeys = 'typing study notes present data security time plan measure calc'.split(' ');
const browseLabels = {
  "en": ["Typing & languages","Math & study","Notes & planning boards","Presentation & display","Code & data","Security & privacy","Clocks & timers","Scheduling & focus","Measurement & testing","Calculations & shopping"],
  "zh-TW": ["打字與語言","數學與學習","筆記與整理","簡報與展示","程式與資料","安全與隱私","時鐘與計時","行程與專注","測量與檢測","計算與消費"],
  "zh-CN": ["打字与语言","数学与学习","笔记与整理","演示与展示","编程与数据","安全与隐私","时钟与计时","日程与专注","测量与检测","计算与消费"],
  "ja": ["タイピングと言語","数学と学習","メモと整理","発表と表示","プログラミングとデータ","セキュリティとプライバシー","時計とタイマー","予定と集中","計測とテスト","計算と買い物"],
  "ko": ["타자와 언어","수학과 학습","메모와 정리","발표와 화면 표시","코딩과 데이터","보안과 개인정보","시계와 타이머","일정과 집중","측정과 검사","계산과 쇼핑"],
  "es": ["Escritura e idiomas","Matemáticas y estudio","Notas y organización","Presentaciones y pantallas","Código y datos","Seguridad y privacidad","Relojes y temporizadores","Agenda y concentración","Medición y pruebas","Cálculos y compras"],
  "pt": ["Digitação e idiomas","Matemática e estudos","Notas e organização","Apresentações e telas","Código e dados","Segurança e privacidade","Relógios e temporizadores","Agenda e foco","Medição e testes","Cálculos e compras"],
  "fr": ["Frappe et langues","Maths et études","Notes et organisation","Présentation et affichage","Code et données","Sécurité et confidentialité","Horloges et minuteries","Agenda et concentration","Mesures et tests","Calculs et achats"],
  "de": ["Tippen und Sprachen","Mathe und Lernen","Notizen und Organisation","Präsentation und Anzeige","Code und Daten","Sicherheit und Datenschutz","Uhren und Timer","Termine und Fokus","Messen und Prüfen","Rechnen und Einkaufen"],
  "it": ["Digitazione e lingue","Matematica e studio","Note e organizzazione","Presentazioni e schermi","Codice e dati","Sicurezza e privacy","Orologi e timer","Agenda e concentrazione","Misure e test","Calcoli e acquisti"],
  "ru": ["Печать и языки","Математика и учёба","Заметки и организация","Презентации и показ","Код и данные","Безопасность и приватность","Часы и таймеры","Планы и концентрация","Измерения и тесты","Расчёты и покупки"],
  "tr": ["Yazma ve diller","Matematik ve öğrenme","Notlar ve düzenleme","Sunum ve ekran","Kod ve veri","Güvenlik ve gizlilik","Saatler ve sayaçlar","Planlama ve odaklanma","Ölçüm ve test","Hesaplama ve alışveriş"],
  "ar": ["الكتابة واللغات","الرياضيات والدراسة","الملاحظات والتنظيم","العروض والشاشات","البرمجة والبيانات","الأمان والخصوصية","الساعات والمؤقتات","الجدولة والتركيز","القياس والاختبار","الحساب والتسوق"],
  "hi": ["टाइपिंग और भाषाएँ","गणित और पढ़ाई","नोट्स और संगठन","प्रस्तुति और प्रदर्शन","कोड और डेटा","सुरक्षा और गोपनीयता","घड़ियाँ और टाइमर","समय-सारणी और एकाग्रता","माप और परीक्षण","गणना और खरीदारी"],
  "bn": ["টাইপিং ও ভাষা","গণিত ও পড়াশোনা","নোট ও সংগঠন","উপস্থাপনা ও প্রদর্শন","কোড ও ডেটা","নিরাপত্তা ও গোপনীয়তা","ঘড়ি ও টাইমার","সময়সূচি ও মনোযোগ","পরিমাপ ও পরীক্ষা","হিসাব ও কেনাকাটা"],
  "id": ["Mengetik dan bahasa","Matematika dan belajar","Catatan dan pengaturan","Presentasi dan tampilan","Kode dan data","Keamanan dan privasi","Jam dan pewaktu","Jadwal dan fokus","Pengukuran dan pengujian","Hitungan dan belanja"],
  "vi": ["Gõ phím và ngôn ngữ","Toán và học tập","Ghi chú và sắp xếp","Trình bày và hiển thị","Lập trình và dữ liệu","Bảo mật và riêng tư","Đồng hồ và hẹn giờ","Lịch và tập trung","Đo lường và kiểm tra","Tính toán và mua sắm"],
  "th": ["การพิมพ์และภาษา","คณิตศาสตร์และการเรียน","บันทึกและจัดระเบียบ","การนำเสนอและแสดงผล","โค้ดและข้อมูล","ความปลอดภัยและความเป็นส่วนตัว","นาฬิกาและตัวจับเวลา","ตารางเวลาและสมาธิ","การวัดและทดสอบ","การคำนวณและซื้อของ"],
};
function browseHeading(key,lang,tags) {
  const i = browseLabelKeys.indexOf(key);
  return i < 0 ? tags[key] : (browseLabels[lang] || browseLabels.en)[i];
}

function directoryView(container, prefix, defaultMode, options = {}) {
  const sort = document.getElementById('sort');
  const direction = document.getElementById('direction');
  const modes = ['category','byTag','modified','created','byName','recent','favorites'];
  const order = Object.keys(browseGroups).filter(k => !k.startsWith('region_')).concat('other');
  const position = item => browseIndex.get(item.id)?.index ?? Number.MAX_SAFE_INTEGER;
  const withinGroup = (a,b) => position(a)-position(b);
  const heading = key => options.browseHeading?.(key,lang) || labels[key] || labels.other;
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
    item.category = item.region ? directoryCategory(id) : browseIndex.get(id)?.key || 'other';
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

    const scoped = options.regionalBrowse?.();
    regionalToggle.disabled = Boolean(scoped);
    const routeLink = regionalPanel.querySelector('.route-link');
    if (routeLink) routeLink.hidden = Boolean(options.routeVisible?.());
    if (scoped) {
      regionalPicker.hidden = true;
      return;
    }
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
      const show = visible(item,heading(item.category));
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
    options.updateJump?.(headings,regionalToggle,lang);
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
    if (options.openRegionalRoute) {
      const link = document.createElement('button');
      link.type = 'button';
      link.className = 'route-link';
      link.textContent = options.regionalRouteLabel(lang) + ' ↑';
      link.onclick = options.openRegionalRoute;
      regionalPanel.append(link);
    }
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
        return rank(bucket(a)) - rank(bucket(b)) || withinGroup(a,b);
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
        for (const item of list.sort((a,b) => order.indexOf(a.category)-order.indexOf(b.category) || withinGroup(a,b))) {
          if (!placed.has(item.id)) {
            placed.add(item.id);
            fragment.append(item.row);
          } else {
            fragment.append(cloneRow(item));
          }
        }
      }
      if (regionalItems.length) {
        regionalItems.sort((a,b) => (sortedRegions.indexOf(a.region) + 1 || 99) - (sortedRegions.indexOf(b.region) + 1 || 99) || withinGroup(a,b));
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
        const headingLabel = key.startsWith('region_') ? labels[key] || options.regionHeading?.(key.slice(7), lang) || labels.other : heading(key);
        h.append(headingLabel, cnt);
        if (key === 'retroGames' && Array.from(document.scripts || []).some(el => el.src.endsWith('/site.js'))) {
          const guide = document.createElement('a');
          guide.className = 'retro-guide';
          guide.setAttribute('href', './about/' + (lang === 'zh-TW' ? 'zh-tw/' : '') + 'retro-games/?lang=' + encodeURIComponent(lang));
          guide.textContent = lang === 'zh-TW' ? '遊戲百科 ↗' : 'Field guide ↗';
          if (lang !== 'zh-TW') guide.lang = 'en';
          h.append(guide);
        }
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
