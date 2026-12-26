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
    const isZh = () => /^zh-(TW|HK|MO|Hant)/i.test(document.documentElement.lang);
    const guideHref = slug => (isZh() ? './about/zh-tw/' : './about/') + slug + '/';
    const picksSlugs = ['typing-studio','xiangqi-master','chess-master','note-paper','mental-math','big-text-board','find-me','dice'];
    const bySlug = new Map();
    const links = [];
    for (const entry of entries) {
      const m = (entry.getAttribute('href') || '').match(/peterkuo\.github\.io\/([\w-]+)\//);
      if (!m) continue;
      const slug = m[1];
      bySlug.set(slug, entry);
      const box = entry.closest('.item') || entry.parentElement;
      const actions = box?.querySelector('.actions') || box;
      if (!actions || actions.querySelector('.guide-link')) continue;
      const a = document.createElement('a');
      a.className = 'guide-link';
      a.href = guideHref(slug);
      a.textContent = 'i';
      a.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:999px;border:1px solid currentColor;opacity:.62;font:700 13px/1 Georgia,serif;text-decoration:none;flex:none';
      a.addEventListener('mouseenter', () => { a.style.opacity = '1'; });
      a.addEventListener('mouseleave', () => { a.style.opacity = '.62'; });
      actions.append(a);
      links.push([a, slug]);
    }

    // Compact online-only "TaiOne's Picks" + "PDF Suite" + "Board & Chess Hall" bar above search tools.
    const toolsBar = document.querySelector('.tools');
    let picksBar, picksLabel, pdfBtn, boardBtn, pickPills = [];
    if (toolsBar && !document.getElementById('authorPicksBar')) {
      picksBar = document.createElement('section');
      picksBar.id = 'authorPicksBar';
      picksBar.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 12px;padding:9px 12px;border-radius:14px;background:rgba(19,105,87,.07);border:1px solid rgba(19,105,87,.18);font-size:13px';
      picksLabel = document.createElement('strong');
      picksLabel.style.cssText = 'margin-inline-end:4px;white-space:nowrap';
      picksBar.append(picksLabel);
      for (const slug of picksSlugs) {
        if (!bySlug.has(slug)) continue;
        const pill = document.createElement('a');
        pill.style.cssText = 'padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.78);border:1px solid rgba(0,0,0,.12);color:inherit;text-decoration:none;white-space:nowrap;font-weight:600';
        picksBar.append(pill);
        pickPills.push([pill, slug]);
      }
      pdfBtn = document.createElement('a');
      pdfBtn.style.cssText = 'margin-inline-start:auto;padding:4px 11px;border-radius:999px;background:#2563a6;color:#fff;text-decoration:none;white-space:nowrap;font-weight:700';
      picksBar.append(pdfBtn);
      boardBtn = document.createElement('a');
      boardBtn.style.cssText = 'padding:4px 11px;border-radius:999px;background:#136957;color:#fff;text-decoration:none;white-space:nowrap;font-weight:700';
      picksBar.append(boardBtn);
      toolsBar.before(picksBar);
    }

    function syncLang() {
      const zh = isZh();
      const lang = document.documentElement.lang || 'en';
      const label = zh ? '查看工具介紹頁' : 'Read product guide';
      for (const [a, slug] of links) {
        a.href = guideHref(slug);
        a.title = label;
        a.setAttribute('aria-label', label);
      }
      if (picksBar) {
        picksLabel.textContent = zh ? '★ 作者推薦' : '★ TaiOne’s Picks';
        for (const [pill, slug] of pickPills) {
          const name = bySlug.get(slug)?.querySelector('strong')?.textContent || slug;
          pill.textContent = name;
          pill.href = 'https://peterkuo.github.io/' + slug + '/?lang=' + encodeURIComponent(lang);
        }
        pdfBtn.textContent = zh ? '📄 PDF 專區 ↗' : '📄 PDF Suite ↗';
        pdfBtn.href = zh ? './about/zh-tw/pdf-tools/' : './about/pdf-tools/';
        boardBtn.textContent = zh ? '♟ 離線棋院 ↗' : '♟ Board Hall ↗';
        boardBtn.href = zh ? './about/zh-tw/board-games/' : './about/board-games/';
      }
    }
    syncLang();
    new MutationObserver(syncLang).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachGuides, {once:true});
  else attachGuides();
})();
