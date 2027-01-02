'use strict';

// If the script was unavailable at startup, retry when history is opened.
const historyMenu = document.getElementById('versions');
let retryingHistory = false;
historyMenu?.addEventListener('toggle', () => {
  if (!historyMenu.open || retryingHistory || document.getElementById('activeVersion').textContent) return;
  const notice = document.getElementById('versionNotice');
  const show = key => {
    notice.dataset.text = key;
    notice.textContent = messages[document.documentElement.lang][key];
    notice.hidden = false;
  };
  retryingHistory = true;
  show('pastLoading');
  const script = document.createElement('script');
  script.src = document.querySelector('script[src^="./versions.js"]').src;
  script.onerror = () => {
    retryingHistory = false;
    script.remove();
    show('pastUnavailable');
  };
  document.head.append(script);
});

const canonical = document.querySelector('link[rel="canonical"]');
const home = canonical.href;
const requested = matchLanguage(new URLSearchParams(location.search).get('lang'));
if (requested) canonical.href = home + '?lang=' + requested;
document.getElementById('language').addEventListener('change', () => { canonical.href = home; });

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const button = document.getElementById('update');
  const status = document.getElementById('updateStatus');
  const search = document.getElementById('query');
  const workers = navigator.serviceWorker;
  const restoreKey = 'webApps.pendingSearch';
  let readyToReload = false;
  let reloading = false;
  try {
    const saved = sessionStorage.getItem(restoreKey);
    if (saved !== null) {
      sessionStorage.removeItem(restoreKey);
      search.value = saved;
      filter();
    }
  } catch { /* Browsers may disable tab storage. */ }

  function applyUpdate() {
    if (!readyToReload || reloading || document.visibilityState !== 'visible' ||
        document.getElementById('inspect').disabled || document.querySelector('dialog').open) return;
    try {
      if (search.value) sessionStorage.setItem(restoreKey, search.value);
    } catch {
      if (search.value) return; // Wait for the search to end rather than losing it.
    }
    reloading = true;
    location.reload();
  }

  function report(key) {
    status.dataset.text = key;
    status.textContent = messages[document.documentElement.lang][key];
  }

  async function check(manual = false) {
    if (readyToReload) return applyUpdate();
    if (button.disabled || (!manual && document.visibilityState !== 'visible')) return;
    button.disabled = true;
    if (manual) report('checking');
    const channel = new MessageChannel();
    let timer;
    try {
      const version = await new Promise((resolve, reject) => {
        timer = setTimeout(reject, 30000);
        channel.port1.onmessage = event => resolve(event.data);
        workers.ready.then(reg => {
          reg.active.postMessage('check-and-update', [channel.port2]);
        }).catch(reject);
      });
      if (!Number.isInteger(version)) throw Error('Update unavailable');
      readyToReload = version > Number(RELEASE.slice(1));
      if (readyToReload) {
        report('updated');
        applyUpdate();
      } else if (manual) report('latest');
    } catch {
      if (manual) report('updateFailed');
    } finally {
      clearTimeout(timer);
      channel.port1.close();
      button.disabled = false;
    }
  }

  workers.register('./sw.js', {updateViaCache:'none'})
    .catch(error => console.warn('Offline cache unavailable', error));
  button.hidden = false;
  button.onclick = () => check(true);
  // Check only this directory. Looking up linked apps still requires a click.
  window.addEventListener('pageshow', () => check());
  window.addEventListener('online', () => check());
  document.addEventListener('visibilitychange', () => check());
  document.querySelector('dialog').addEventListener('close', applyUpdate);
  search.addEventListener('input', applyUpdate);
  document.getElementById('reset').addEventListener('click', applyUpdate);
  document.getElementById('inspect').addEventListener('versions-checked', applyUpdate);
}

// A user-requested check reads public text only. It never installs an app.
function displayRelease(label) {
  return label.replace(/^v(\d{1,2})$/, (_,digits) => 'v'+digits.padStart(3,'0'));
}

async function publishedVersion(entry) {
  const url = new URL(entry.href);
  url.search = '';
  url.hash = '';
  if (url.origin !== 'https://peterkuo.github.io' || !/^\/[\w-]+\/$/.test(url.pathname)) throw Error('Unexpected site');
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),25000);
  async function read(file) {
    const response = await fetch(url.href+file, {
      cache:'no-store', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer', signal:controller.signal
    });
    if (!response.ok) throw Error('Unavailable');
    return (await response.text()).replaceAll('\r\n','\n');
  }
  try {
    const id = url.pathname.split('/')[1];
    if (/^web/.test(id) || entry.querySelector('[data-version-file]')) {
      const file = await read('version.js');
      const match = file.match(/\bRELEASE\s*=\s*['"](v\d+)['"]/);
      if (!match) throw Error('Missing version');
      return displayRelease(match[1]);
    }
    const html = await read('');
    const version = html.match(/\bAPP_VERSION\s*=\s*['"](v[\d.]+)['"]/);
    if (version) return displayRelease(version[1]);
    // Match the dashboard's content ID for pages without a release label.
    const paths = new Set();
    for (const m of html.matchAll(/<(?:script|link)\b[^>]*?\s(?:src|href)=["'](?:\.\/)?([^"'?#]+)[^"']*["']/gi)) {
      if (/^(?:[\w-]+\.(?:js|css)|js\/[\w-]+\.js)$/.test(m[1])) paths.add(m[1]);
    }
    const parts = [html];
    for (const path of [...paths].sort()) parts.push(path,await read(path));
    const bytes = new TextEncoder().encode(parts.join('\0'));
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    return '#'+[...digest.slice(0,4)].map(n=>n.toString(16).padStart(2,'0')).join('');
  } finally {
    clearTimeout(timeout);
  }
}

const inspect = document.getElementById('inspect');
inspect.onclick = async () => {
  if (inspect.disabled) return;
  const stamp = document.getElementById('stamp');
  inspect.disabled = true;
  stamp.dataset.text='checking';
  stamp.textContent=messages[document.documentElement.lang].checking;
  const queue = [...document.querySelectorAll('.entry')];
  let failed=0;
  async function check() {
    while (queue.length) {
      const entry=queue.shift();
      const version=entry.querySelector('code');
      try {
        version.textContent=await publishedVersion(entry);
        entry.classList.remove('failed');
      } catch {
        failed++;
        version.textContent='—';
        entry.classList.add('failed');
      }
    }
  }
  await Promise.all(Array.from({length:4},check));
  delete stamp.dataset.text;
  const lang=document.documentElement.lang;
  stamp.textContent=failed ? '⚠ '+failed+' / '+document.querySelectorAll('.entry').length :
    '✓ '+new Date().toLocaleString(lang,{dateStyle:'short',timeStyle:'short'});
  inspect.disabled=false;
  inspect.dispatchEvent(new Event('versions-checked'));
};

// Count public page visits only. Keep URL parameters and application data private.
(() => {
  const path = '/webApps/';
  if (typeof window === 'undefined' || location.origin !== 'https://peterkuo.github.io' ||
      (location.pathname !== path && location.pathname !== path + 'index.html') ||
      window.top !== window.self || !navigator.onLine) return;

  function countVisit() {
    if (document.visibilityState !== 'visible' || document.prerendering) return;
    document.removeEventListener('visibilitychange', countVisit);
    if (!navigator.onLine) return;
    const endpoint = 'https://taione.goatcounter.com/count?p=' + path +
      '&t=webApps&rnd=' + Math.random().toString(36).slice(2);
    fetch(endpoint, {
      mode: 'no-cors', credentials: 'omit', referrerPolicy: 'origin',
      cache: 'no-store'
    }).catch(() => {}); // A blocked counter must not affect the tool.
  }
  document.addEventListener('visibilitychange', countVisit);
  countVisit();
})();
// End page count.

(() => {
  if (typeof window === 'undefined' || location.origin !== 'https://peterkuo.github.io' ||
      !['/webApps/', '/webApps/index.html'].includes(location.pathname)) return;
  const labels = {
    en: 'Online page views only', 'zh-TW': '只統計線上頁面瀏覽', 'zh-CN': '仅统计在线页面浏览',
    ja: 'オンラインのページ閲覧のみ', ko: '온라인 페이지 조회만 집계',
    es: 'Solo visitas en línea', pt: 'Apenas visitas online', fr: 'Consultations en ligne uniquement',
    de: 'Nur Online-Seitenaufrufe', it: 'Solo visualizzazioni online', ru: 'Только просмотры онлайн',
    tr: 'Yalnızca çevrimiçi sayfa görüntülemeleri', ar: 'مشاهدات الصفحة عبر الإنترنت فقط',
    hi: 'केवल ऑनलाइन पेज व्यू', bn: 'শুধু অনলাইন পৃষ্ঠা দর্শন',
    id: 'Hanya kunjungan halaman daring', vi: 'Chỉ đếm lượt xem trực tuyến', th: 'นับเฉพาะการเข้าชมหน้าออนไลน์'
  };
  function notice() {
    const status = document.getElementById('updateStatus');
    if (!status) return;
    const note = document.createElement('small');
    note.dir = 'auto';
    note.style.display = 'block';
    note.style.overflowWrap = 'anywhere';
    function translate() {
      const lang = document.documentElement.lang.replace(/^zh-Hant.*$/, 'zh-TW').replace(/^zh-Hans.*$/, 'zh-CN');
      note.textContent = (labels[lang] || labels.en) + ' · GoatCounter';
    }
    translate();
    status.after(note);
    new MutationObserver(translate).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', notice, {once:true});
  else notice();
})();

// Online-only product guide links beside each tool (kept out of offline.html).
(() => {
  if (typeof window === 'undefined' || location.protocol === 'file:') return;
  function attachGuides() {
    if (typeof document.querySelectorAll !== 'function') return;
    const entries = [...document.querySelectorAll('.entry')];
    if (!entries.length) return;
const guideEditions = {"ae-customs-import":["ar"],"ae-dewa-bill":["ar"],"ae-dld-buy":["ar"],"ae-ejari-chiller":["ar"],"ae-epg-size":["ar"],"ae-golden-visa":["ar"],"ae-gratuity-eos":["ar"],"ae-iloe-salary":["ar"],"ae-maternity-sick":["ar"],"ae-nol-pass":["ar"],"ae-ot-leave":["ar"],"ae-rera-rent":["ar"],"ae-traffic-salik":["ar"],"ae-vat-corp":["ar"],"at-abfertigung":["de"],"at-brutto-netto":["de"],"at-familienbonus":["de"],"at-kaufnebenkosten":["de"],"at-kinderbetreuungsgeld":["de"],"at-kuendigung":["de"],"at-miet-kaution":["de"],"at-nova-car":["de"],"at-pendlerpauschale":["de"],"at-post-paket":["de"],"at-rezeptgebuehr":["de"],"at-strom-snap":["de"],"at-svs-epu":["de"],"be-atn-car":["nl","fr"],"be-bpost-size":["nl","fr"],"be-bruto-netto":["nl","fr"],"be-btw-freelance":["nl","fr"],"be-ecocheque-meal":["nl","fr"],"be-flex-train":["nl","fr"],"be-huur-index":["nl","fr"],"be-kadastraal-ov":["nl","fr"],"be-kinderopvang":["nl","fr"],"be-maximumfactuur":["nl","fr"],"be-opzeg-notice":["nl","fr"],"be-ouderschapsverlof":["nl","fr"],"be-registratie":["nl","fr"],"be-vakantiegeld":["nl","fr"],"big-text-board":["ja","ko","es","pt","ar","hi"],"br-aluguel-igpm":["pt"],"br-clt-vs-pj":["pt"],"br-correios-size":["pt"],"br-decimo-terceiro":["pt"],"br-ferias-calc":["pt"],"br-fgts-saque":["pt"],"br-inss-irrf":["pt"],"br-itbi-buy":["pt"],"br-mei-das":["pt"],"br-remessa-conforme":["pt"],"br-rescisao":["pt"],"br-vale-transporte":["pt"],"ca-ccb-check":["fr"],"ca-cpp-oas":["fr"],"ca-cwelcc-childcare":["fr"],"ca-dental-gap":["fr"],"ca-ei-parental":["fr"],"ca-gst-hst":["fr"],"ca-land-transfer":["fr"],"ca-post-box":["fr"],"ca-pr-citizenship":["fr"],"ca-prov-tax":["fr"],"ca-rent-increase":["fr"],"ca-rrsp-tfsa":["fr"],"ca-t2125-home":["fr"],"ch-cross-border":["de","fr","it"],"ch-einkaufszoll":["de","fr","it"],"ch-halbtax-plus":["de","fr","it"],"ch-hypothek-trag":["de","fr","it"],"ch-ipv-praemien":["de","fr","it"],"ch-kita-subvention":["de","fr","it"],"ch-krankenkasse":["de","fr","it"],"ch-kuendigung":["de","fr","it"],"ch-lohn-netto":["de","fr","it"],"ch-mutterschaft-eo":["de","fr","it"],"ch-mwst-check":["de","fr","it"],"ch-paket-zoll":["de","fr","it"],"ch-pillar-3a":["de","fr","it"],"ch-post-paket":["de","fr","it"],"ch-quellensteuer":["de","fr","it"],"ch-rent-ref":["de","fr","it"],"ch-strom-gemeinde":["de","fr","it"],"de-alg1":["de"],"de-deutschlandticket":["de"],"de-elterngeld":["de"],"de-kleinunternehmer":["de"],"de-kuendigung":["de"],"de-mietminderung":["de"],"de-minijob-midijob":["de"],"de-nebenkosten-check":["de"],"de-pfand-porto":["de"],"de-rundfunk-check":["de"],"de-sepa-qr":["de"],"de-steuerklasse":["de"],"de-zuzahlung":["de"],"decision-wheel":["id","vi","th"],"dk-aktieskat":["da"],"dk-barsel-plan":["da"],"dk-bolig-skat":["da"],"dk-dagpenge":["da"],"dk-feriepenge":["da"],"dk-forskerordning":["da"],"dk-friplads":["da"],"dk-korselsfradrag":["da"],"dk-leje-depositum":["da"],"dk-lon-netto":["da"],"dk-medicintilskud":["da"],"dk-moms-freelance":["da"],"dk-opsigelse":["da"],"dk-pendler20":["da"],"dk-postnord-size":["da"],"es-abono-unico":["es"],"es-alquiler-fianza":["es"],"es-autonomo-fee":["es"],"es-baja-medica":["es"],"es-beckham-law":["es"],"es-copago-farmacia":["es"],"es-correos-size":["es"],"es-finiquito":["es"],"es-irpf-neto":["es"],"es-itp-buy":["es"],"es-iva-trimestre":["es"],"es-luz-2td":["es"],"es-maternidad-guarderia":["es"],"es-paro-check":["es"],"es-permiso-nacimiento":["es"],"es-subsidio-sepe":["es"],"fr-auto-entrepreneur":["fr"],"fr-brut-net":["fr"],"fr-cerfa-attestation":["fr"],"fr-cmg-garde":["fr"],"fr-colissimo-size":["fr"],"fr-depot-garantie":["fr"],"fr-frais-km":["fr"],"fr-frais-notaire":["fr"],"fr-navigo":["fr"],"fr-preavis-lettre":["fr"],"fr-quotient-familial":["fr"],"fr-remboursement-sante":["fr"],"fr-rupture-conv":["fr"],"id-bphtb-buy":["id"],"id-bpjs-net":["id"],"id-import-parcel":["id"],"id-jak-transit":["id"],"id-jne-vol":["id"],"id-kitas-183":["id"],"id-lembur-calc":["id"],"id-pesangon":["id"],"id-pln-token":["id"],"id-pph21-ter":["id"],"id-ppn-calc":["id"],"id-thr-calc":["id"],"id-umkm-tax":["id"],"in-capital-gains":["hi"],"in-ctc-inhand":["hi"],"in-customs-baggage":["hi"],"in-delhi-metro":["hi"],"in-gratuity-epf":["hi"],"in-gst-invoice":["hi"],"in-hra-exempt":["hi"],"in-indiapost-size":["hi"],"in-nps-ppf":["hi"],"in-pmjay-cover":["hi"],"in-rent-agreement":["hi"],"in-stamp-duty":["hi"],"in-tax-regime":["hi"],"it-affitto-notice":["it"],"it-atm-milano":["it"],"it-bonus-nido":["it"],"it-cedolare-secca":["it"],"it-congedo-parentale":["it"],"it-forfettario":["it"],"it-imu-calc":["it"],"it-luce-fasce":["it"],"it-naspi-calc":["it"],"it-poste-size":["it"],"it-prima-casa":["it"],"it-ral-netto":["it"],"it-rientro-cervelli":["it"],"it-tfr-calc":["it"],"jp-childcare-benefit":["ja"],"jp-electricity-tier":["ja"],"jp-furusato":["ja"],"jp-income-wall":["ja"],"jp-invoice-calc":["ja"],"jp-med-cap":["ja"],"jp-noshi-guide":["ja"],"jp-post-size":["ja"],"jp-rent-audit":["ja"],"jp-rirekisho":["ja"],"jp-taikyo-check":["ja"],"jp-wareki-lens":["ja"],"kr-age-man":["ko"],"kr-annual-leave":["ko"],"kr-brokerage-fee":["ko"],"kr-card-25":["ko"],"kr-delivery-box":["ko"],"kr-gift-tax":["ko"],"kr-idolbom-cost":["ko"],"kr-jeonse-guard":["ko"],"kr-kepco-bill":["ko"],"kr-overseas-duty":["ko"],"kr-parental-leave":["ko"],"kr-salary-net":["ko"],"kr-severance-calc":["ko"],"kr-wolse-convert":["ko"],"mx-aguinaldo-vac":["es"],"mx-envio-vol":["es"],"mx-finiquito":["es"],"mx-importacion-express":["es"],"mx-infonavit-pts":["es"],"mx-isai-buy":["es"],"mx-isr-neto":["es"],"mx-iva-retencion":["es"],"mx-metrobus":["es"],"mx-ptu-calc":["es"],"mx-resico-tax":["es"],"mx-uma-convert":["es"],"my-dsr-loan":["ms"],"my-ea-ot-leave":["ms"],"my-epf-pcb":["ms"],"my-income-tax":["ms"],"my-lvg-import":["ms"],"my-my50-pass":["ms"],"my-poslaju-size":["ms"],"my-roadtax-calc":["ms"],"my-sst-invoice":["ms"],"my-stamp-rpgt":["ms"],"my-tenancy-stamp":["ms"],"my-tnb-bill":["ms"],"my-zakat-rebate":["ms"],"nl-30-ruling":["nl"],"nl-box3-tax":["nl"],"nl-bruto-netto":["nl"],"nl-eigen-risico":["nl"],"nl-energie-dynamisch":["nl"],"nl-huurprijs":["nl"],"nl-hypotheek-max":["nl"],"nl-ns-dal":["nl"],"nl-ouderschapsverlof":["nl"],"nl-postnl-size":["nl"],"nl-toeslagen-check":["nl"],"nl-transitie-pay":["nl"],"nl-zzp-tax":["nl"],"no-ask-skatt":["nb"],"no-barnehage":["nb"],"no-bolig-doc":["nb"],"no-elbil-mva":["nb"],"no-feriepenger":["nb"],"no-foreldrepenger":["nb"],"no-formuesskatt":["nb"],"no-frikort":["nb"],"no-mva-enk":["nb"],"no-oppsigelse":["nb"],"no-posten-size":["nb"],"no-ruter-reis":["nb"],"no-skatt-netto":["nb"],"no-sykepenger":["nb"],"pdf-forge":["fr","de","es","zh-CN","it","tr","bn","ru"],"ph-13th-separation":["fil"],"ph-bir-8pct":["fil"],"ph-boc-import":["fil"],"ph-cgt-dst":["fil"],"ph-lrt-mrt-fare":["fil"],"ph-ot-nightdiff":["fil"],"ph-pagibig-loan":["fil"],"ph-philhealth-gap":["fil"],"ph-post-size":["fil"],"ph-rent-control":["fil"],"ph-retirement-ra7641":["fil"],"ph-sss-maternity":["fil"],"ph-train-net":["fil"],"ph-vat-ewt":["fil"],"pl-aktywny-rodzic":["pl"],"pl-bezrobotny":["pl"],"pl-bilet-miejski":["pl"],"pl-ikze-ike":["pl"],"pl-inpost-size":["pl"],"pl-l4-chorobowe":["pl"],"pl-macierzynski":["pl"],"pl-najem-ryczalt":["pl"],"pl-pcc-buy":["pl"],"pl-pit-netto":["pl"],"pl-uop-vs-b2b":["pl"],"pl-vat-split":["pl"],"pl-wypowiedzenie":["pl"],"pl-zus-ulga":["pl"],"pt-arrendamento":["pt"],"pt-ctt-size":["pt"],"pt-imi-calc":["pt"],"pt-imt-buy":["pt"],"pt-irs-netto":["pt"],"pt-iva-calc":["pt"],"pt-licenca-parental":["pt"],"pt-luz-potencia":["pt"],"pt-mais-valias":["pt"],"pt-nhr-ifici":["pt"],"pt-passe-verde":["pt"],"pt-recibos-verdes":["pt"],"pt-rescisao-calc":["pt"],"pt-subsidio-desemprego":["pt"],"redaction-pen":["fr","de","es"],"sa-ejar-rent":["ar"],"sa-electricity":["ar"],"sa-eosb-calc":["ar"],"sa-gosi-salary":["ar"],"sa-hijri-date":["ar"],"sa-import-duty":["ar"],"sa-iqama-fees":["ar"],"sa-maternity-sick":["ar"],"sa-medical-copay":["ar"],"sa-nitaqat-calc":["ar"],"sa-ot-leave":["ar"],"sa-rett-vat":["ar"],"sa-riyadh-pass":["ar"],"sa-spl-size":["ar"],"sa-zakat-cit":["ar"],"se-bolan-amortering":["sv"],"se-foraldrapenning":["sv"],"se-isk-skatt":["sv"],"se-kvartspris":["sv"],"se-lakemedel":["sv"],"se-lone-netto":["sv"],"se-maxtaxa":["sv"],"se-moms-calc":["sv"],"se-pantbrev-lagfart":["sv"],"se-postnord-size":["sv"],"se-rot-rut":["sv"],"se-semester-pay":["sv"],"se-sl-kort":["sv"],"se-tandvard":["sv"],"se-uppsagning":["sv"],"se-vab-sjuklon":["sv"],"seat-draw":["id","vi","th"],"sg-absd-stamp":["zh-CN"],"sg-bto-grant":["zh-CN"],"sg-cdc-gst":["zh-CN"],"sg-coe-parf":["zh-CN"],"sg-compass-check":["zh-CN"],"sg-cpf-split":["zh-CN"],"sg-income-tax":["zh-CN"],"sg-medishield-gap":["zh-CN"],"sg-mom-notice":["zh-CN"],"sg-shared-parental":["zh-CN"],"sg-singpost-size":["zh-CN"],"sg-tenancy-stamp":["zh-CN"],"sign-local":["fr","de","es"],"team-maker":["id","vi","th"],"teleprompter":["es","pt","ar","hi"],"th-bts-mrt-pass":["th"],"th-buddhist-year":["th"],"th-import-duty":["th"],"th-income-tax":["th"],"th-land-transfer":["th"],"th-maternity-child":["th"],"th-ot-calc":["th"],"th-post-calc":["th"],"th-power-ft":["th"],"th-rental-law":["th"],"th-severance-pay":["th"],"th-sso-salary":["th"],"th-vat-wht":["th"],"th-visa-90day":["th"],"typing-studio":["ja","ko","es","pt","zh-CN","it","tr","bn","ru"],"vn-bhxh-lump":["vi"],"vn-bhyt-cap":["vi"],"vn-evn-bill":["vi"],"vn-gross-net":["vi"],"vn-import-parcel":["vi"],"vn-maternity-bhxh":["vi"],"vn-metro-pass":["vi"],"vn-ot-calc":["vi"],"vn-pit-refund":["vi"],"vn-post-size":["vi"],"vn-property-fee":["vi"],"vn-severance-pay":["vi"],"vn-tet-bonus":["vi"],"vn-trc-183day":["vi"],"vn-vat-invoice":["vi"],"be-groeipakket":["nl","fr"],"ca-grocery-cwb":["fr"],"ca-on-overtime":["fr"],"ch-ahv-13":["de","fr","it"],"fr-prime-activite":["fr"],"in-freelance-presumptive":["hi"],"in-medicine-ceiling":["hi"],"jp-hoken-retire":["ja"],"jp-tedori-calc":["ja"],"mx-horas-extra":["es"],"mx-imss-familia":["es"],"nl-zonnepanelen":["nl"],"ph-minwage-audit":["fil"],"pl-dodatek-mieszkanie":["pl"],"th-sso-pension":["th"],"vn-bhyt-family":["vi"],"at-familienbeihilfe":["de"],"at-geringfuegig-kombi":["de"],"at-pflegegeld":["de"],"at-wohnbeihilfe-wien":["de"],"be-capaciteitstarief":["nl","fr"],"be-eindejaarspremie":["nl","fr"],"be-flight-eu261":["nl","fr"],"be-import-bpost":["nl","fr"],"be-zonnepanelen":["nl","fr"],"br-bolsa-familia":["pt"],"br-cartao-rotativo":["pt"],"br-conta-luz":["pt"],"br-horas-extras-dsr":["pt"],"br-renda-fixa-cdb-lci":["pt"],"ca-cbbsa-customs":["fr"],"ca-flight-appr":["fr"],"ca-resp-grant":["fr"],"ch-betreuungsurlaub":["de","fr","it"],"ch-flight-eu261":["de","fr","it"],"de-brutto-netto":["de"],"de-erbschaftsteuer":["de"],"de-flight-eu261":["de"],"de-kinderzuschlag":["de"],"de-pflege-kombi":["de"],"de-pv-eeg":["de"],"de-wohngeld":["de"],"dk-boligstoette":["da"],"dk-flight-eu261":["da"],"dk-storebaelt":["da"]};
    const localNames = {ru:'Русский',tr:'Türkçe',bn:'বাংলা',nl:'Nederlands',ms:'Bahasa Melayu',nb:'Norsk bokmål',da:'Dansk',sv:'Svenska',pl:'Polski',fil:'Filipino',fr:'Français',it:'Italiano',ar:'العربية',es:'Español',hi:'हिन्दी',id:'Bahasa Indonesia',de:'Deutsch',ja:'日本語',ko:'한국어',pt:'Português',th:'ไทย',vi:'Tiếng Việt','zh-CN':'简体中文'};
    const readerLanguage = () => {
      const active = document.documentElement.lang;
      const requested = new URL(location.href).searchParams.get('lang');
      const auto = document.getElementById('language')?.value === 'auto';
      const source = requested || (auto ? navigator.language : '');
      const base = (source || '').split('-')[0];
      const extra = base === 'no' ? 'nb' : base === 'tl' ? 'fil' : base;
      if (['nl','ms','nb','da','sv','pl','fil'].includes(extra)) return extra;
      return /^zh-(TW|HK|MO|Hant)/i.test(active) ? 'zh-TW' : active;
    };
    function guideLanguage(slug, lang) {
      return lang === 'zh-TW' || guideEditions[slug]?.includes(lang) ? lang : 'en';
    }
    function guideHref(slug, lang) {
      const target = guideLanguage(slug, lang);
      const prefix = target === 'en' ? '' : target.toLowerCase() + '/';
      const query = target === 'en' && lang && lang !== 'en' ? '?lang=' + encodeURIComponent(lang) : '';
      return './about/' + prefix + slug + '/' + query;
    }
    const links = [];
    for (const entry of entries) {
      const m = (entry.getAttribute('href') || '').match(/peterkuo\.github\.io\/([\w-]+)\//);
      if (!m) continue;
      const slug = m[1];
      const box = entry.closest('.item') || entry.parentElement;
      const actions = box?.querySelector('.actions') || box;
      if (!actions || actions.querySelector('.guide-link')) continue;
      addGuide(actions, slug);
    }

    // Keep the two links as siblings for native middle-click and keyboard navigation.
    for (const card of document.querySelectorAll('.featured-card[data-slug]')) {
      if (card.closest('.featured-item')) continue;
      const box = document.createElement('div');
      box.className = 'featured-item';
      card.replaceWith(box);
      box.append(card);
      addGuide(box, card.dataset.slug, card.querySelector('strong'));
    }
    const typing = document.querySelector('.typing-feature');
    if (typing && !typing.querySelector('.guide-link')) {
      addGuide(typing, 'typing-studio', document.querySelector('[data-text="app14"]'));
    }

    function addGuide(actions, slug, name) {
      const a = document.createElement('a');
      a.className = 'guide-link';
      a.href = guideHref(slug, readerLanguage());
      a.textContent = 'i';
      a.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:999px;border:1px solid currentColor;opacity:.62;font:700 13px/1 Georgia,serif;text-decoration:none;flex:none';
      a.addEventListener('mouseenter', () => { a.style.opacity = '1'; });
      a.addEventListener('mouseleave', () => { a.style.opacity = '.62'; });
      actions.append(a);
      links.push([a, slug, name]);
    }

    function syncLang() {
      const lang = readerLanguage();
      for (const [a, slug, name] of links) {
        a.href = guideHref(slug, lang);
        a.hreflang = guideLanguage(slug, lang);
        const label = a.hreflang === 'zh-TW' ? '查看工具介紹頁' : a.hreflang === 'en' ? 'Read product guide in English' : 'About · ' + localNames[a.hreflang];
        a.title = name ? label + ' · ' + name.textContent : label;
        a.setAttribute('aria-label', a.title);
      }
    }
    syncLang();
    new MutationObserver(syncLang).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachGuides, {once:true});
  else attachGuides();
})();
