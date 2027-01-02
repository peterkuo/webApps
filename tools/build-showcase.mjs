// Generates static bilingual (en / zh-TW) SEO showcase pages for every public app
// listed in webApps/index.html, plus about/index.html, about/zh-tw/index.html,
// shared CSS, crisp SVG preview cards, and an updated sitemap.xml.
import { editions, pathFor, regionalPaths } from './guide-languages.mjs';
import { buildRetroPage } from './retro-guide.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { AUTHOR_PICKS, CATEGORY_LABELS, PDF_CORE_SLUGS, PDF_SUPPORT_SLUGS, SHOWCASE } from './showcase-data.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const SITE = 'https://peterkuo.github.io/webApps/';
const ORIGIN = 'https://peterkuo.github.io/';
const GITHUB = 'https://github.com/peterkuo/';

const PALETTES = {
  forest: { bg: '#e6f0ea', ink: '#144c3c', accent: '#136957', soft: '#d3e5db' },
  rust:   { bg: '#f4eae3', ink: '#6e2e19', accent: '#b44d2a', soft: '#ebd8cb' },
  blue:   { bg: '#e5eef6', ink: '#1d4368', accent: '#2563a6', soft: '#d2e2f0' },
  gold:   { bg: '#f5efe0', ink: '#664812', accent: '#a8741a', soft: '#eadfc5' },
  violet: { bg: '#eeeaf6', ink: '#3f2a6d', accent: '#6244a8', soft: '#dfd6f0' },
  night:  { bg: '#e6ebf0', ink: '#1d2d3d', accent: '#2d4b66', soft: '#d3dde6' },
};

const esc = s => String(s || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

function loadDirectoryData() {
  const html = readFileSync(path.join(ROOT, 'index.html'), 'utf8').replaceAll('\r\n', '\n');
  const require = createRequire(import.meta.url);
  const { messages } = require(path.join(ROOT, 'locales.js'));
  const dirSrc = readFileSync(path.join(ROOT, 'directory-view.js'), 'utf8');
  const { directoryGroups, directoryCategory } = runInNewContext(
    dirSrc + '\n({ directoryGroups, directoryCategory })'
  );

  const entryRe = /<a class="entry ([a-z]+)"(?:\s+data-region="([A-Z]{2})")?\s+href="https:\/\/peterkuo\.github\.io\/([\w-]+)\/"(?:\s+data-region="([A-Z]{2})")?>[\s\S]*?<svg class="tile" viewBox="0 0 24 24"[^>]*>([\s\S]*?)<\/svg>[\s\S]*?<strong data-text="(app\d+)">([^<]+)<\/strong><small data-text="(summary\d+)">([^<]+)<\/small>[\s\S]*?<code dir="ltr">([^<]+)<\/code>/g;
  const apps = [];
  for (const m of html.matchAll(entryRe)) {
    const [, tone, regBefore, slug, regAfter, iconInner, appKey, , sumKey, , version] = m;
    const region = regBefore || regAfter || '';
    const cat = directoryCategory(slug);
    apps.push({
      slug,
      region,
      tone: PALETTES[tone] ? tone : 'forest',
      iconInner: iconInner.trim(),
      appKey,
      sumKey,
      version: version.trim(),
      cat,
      nameEn: messages.en[appKey] || slug,
      nameZh: messages['zh-TW'][appKey] || messages.en[appKey] || slug,
      sumEn: messages.en[sumKey] || '',
      sumZh: messages['zh-TW'][sumKey] || messages.en[sumKey] || '',
    });
  }
  if (!apps.length) throw new Error('No public apps parsed from index.html');
  return { apps, messages, directoryGroups };
}

function copyFor(app, lang) {
  const custom = SHOWCASE[app.slug]?.[lang];
  const isZh = lang === 'zh-TW';
  const name = isZh ? app.nameZh : app.nameEn;
  const summary = isZh ? app.sumZh : app.sumEn;
  const catLabel = (CATEGORY_LABELS[app.cat] || CATEGORY_LABELS.other)[lang];
  if (custom) {
    return {
      name,
      summary,
      catLabel,
      headline: custom.headline,
      problem: custom.problem,
      highlights: custom.highlights,
      scenarios: custom.scenarios,
      keywords: custom.keywords,
      faq: custom.faq,
    };
  }
  return isZh ? {
    name,
    summary,
    catLabel,
    headline: summary || `${name}——免安裝、無廣告、可離線保存的免費瀏覽器工具。`,
    problem: [
      ['為了簡單需求得下載肥大 App，打開還滿屏廣告與登入牆', '免安裝免註冊，打開瀏覽器一秒開始使用'],
      ['沒有網路或換台裝置就打不開原本的線上工具', '支援加到主畫面與下載單一離線 HTML 檔，斷網也能永久用']
    ],
    highlights: [
      summary || '專注單一核心體驗，介面清爽直覺零干擾',
      '完全免費、開源透明、零廣告、不蒐集個人資料',
      '支援 18 種語言、跨手機／平板／電腦，並可自行下載離線 HTML'
    ],
    scenarios: ['日常隨手開啟即用的輕量工具', '無網路或飛航模式下的離線使用', '跨 iPhone、Android 與電腦免安裝即刻分享'],
    keywords: `${name}, 免費網頁工具, 免安裝, 無廣告, 離線使用, 開源, TaiOne`,
    faq: [`${name}真的免費又可以離線用嗎？`, '完全免費、零廣告且開源。你可以直接加到手機主畫面，或點擊下載離線 HTML 單檔，沒網路也能照常使用。']
  } : {
    name,
    summary,
    catLabel,
    headline: summary || `${name} — free, ad-free, offline-ready browser tool.`,
    problem: [
      ['Simple everyday tasks get trapped behind bloated apps, ads, and sign-up walls', 'Opens straight in your browser with zero ads, zero login, and instant speed'],
      ['Online web tools stop working the moment Wi-Fi drops', 'Install to Home Screen or download a single portable offline HTML file']
    ],
    highlights: [
      summary || 'Focused, calm interface crafted for immediate everyday use',
      'Free, open source, ad-free, and privacy-respecting by design',
      '18 languages across phones, tablets, and desktops — works 100% offline'
    ],
    scenarios: ['Instant everyday browser utility with zero clutter', 'Reliable offline use during flights, commutes, or in classrooms', 'Sharing a working tool link with friends who do not want to install an app'],
    keywords: `${name}, free browser tool, offline web app, no ads, open source, TaiOne`,
    faq: [`Is ${name} really free and able to work offline?`, 'Yes — 100% free, ad-free, and open source. Add it to your Home Screen or download the standalone offline HTML file to use it without internet.']
  };
}

function studioCard() {
  const keys = ['A','S','D','F','G','H','J','K','L',';'];
  const symbols = [...'ㄇㄋㄎㄑㄕㄘㄨㄜㄠㄤ'];
  const row = keys.map((k,i) => {
    const home = k === 'F' || k === 'J';
    return `<g transform="translate(${84 + i * 104} 264)">
    <rect width="94" height="126" rx="14" fill="${home ? '#ffc969' : '#fffdf6'}"/>
    <text x="15" y="45" font-size="34" fill="#103e39">${k}</text>
    <text x="43" y="96" font-size="37" fill="#185a52">${symbols[i]}</text>
${home ? '<path d="M32 113h30" stroke="#774708" stroke-width="5" stroke-linecap="round"/>' : ''}
    </g>`;
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="Typing Studio · 注音基準排" font-family="system-ui, sans-serif" font-weight="700">
  <rect width="1200" height="630" fill="#113e39"/>
  <text x="84" y="92" font-size="27" fill="#9fe1c8" letter-spacing="4">TAIONE  /  TYPING STUDIO</text>
  <text x="80" y="193" font-size="72" fill="#fffdf6">多語盲打  ·  Zhuyin</text>
  ${row}
  <g fill="#ffc969" text-anchor="middle" font-size="30"><text x="443" y="451">F</text><text x="755" y="451">J</text></g>
  <text x="84" y="555" font-size="35" fill="#fffdf6">先摸到凸點，再看螢幕。  Find the bumps on F and J.</text>
</svg>\n`;
}


function buildCardSvg(app) {
  const p = PALETTES[app.tone] || PALETTES.forest;
  const title = esc(app.nameEn);
  const zh = esc(app.nameZh);
  if (app.slug === "typing-studio") return studioCard();
  const sub = esc((app.sumEn || '').slice(0, 72));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${p.bg}"/>
  <rect x="48" y="48" width="1104" height="534" rx="36" fill="#fcfcf8" stroke="${p.soft}" stroke-width="3"/>
  <rect x="96" y="108" width="116" height="116" rx="28" fill="${p.bg}" stroke="${p.soft}" stroke-width="2"/>
  <g transform="translate(120 132) scale(2.85)" fill="none" stroke="${p.accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${app.iconInner}</g>
  <text x="248" y="156" fill="${p.accent}" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-size="24" font-weight="700" letter-spacing="1.5">TAIONE · WEBAPPS · ${esc(app.version)}</text>
  <text x="248" y="216" fill="${p.ink}" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-size="54" font-weight="750">${title}</text>
  <text x="96" y="308" fill="${p.ink}" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-size="34" font-weight="600" opacity="0.88">${zh}</text>
  <text x="96" y="372" fill="#465851" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-size="26">${sub}</text>
  <g transform="translate(96 446)">
    <rect width="1008" height="72" rx="18" fill="${p.bg}"/>
    <text x="28" y="45" fill="${p.ink}" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-size="23" font-weight="600">No install · Ad-free · Open source · Free · Downloadable offline HTML</text>
  </g>
</svg>
`;
}

function buildStyleCss() {
  return `:root{--bg:#f6f5ef;--paper:#fffefb;--ink:#182b24;--muted:#52645d;--line:#dde2d8;--accent:#136957;--accent-hover:#0e5244;--soft:#e5efe9;--pill:#edf2ec}
@media(prefers-color-scheme:dark){:root{--bg:#121816;--paper:#1a221f;--ink:#edf3ef;--muted:#a2b4ac;--line:#2a3732;--accent:#4ec4a5;--accent-hover:#6bd4b8;--soft:#1f332c;--pill:#222d29}}
*{box-sizing:border-box}
html{background:var(--bg);color:var(--ink);font:16px/1.68 system-ui,-apple-system,"Segoe UI","Noto Sans TC",sans-serif;-webkit-text-size-adjust:100%}
body{margin:0}
a{color:inherit}
.wrap{max-width:960px;margin:0 auto;padding:0 20px}
header{border-bottom:1px solid var(--line);background:var(--paper)}
.studio .wrap.bar,.studio .wrap.hero{padding-inline:20px}
.bar{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:60px;flex-wrap:wrap;padding:10px 0}
.brand{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-weight:700;letter-spacing:-.01em}
.nav-links{display:flex;align-items:center;gap:14px;font-size:.93rem;color:var(--muted);flex-wrap:wrap}
.nav-links a{text-decoration:none;padding:6px 10px;border-radius:10px}
.nav-links a:hover{background:var(--pill);color:var(--ink)}
.hero{padding:42px 0 30px;display:grid;grid-template-columns:1.15fr .85fr;gap:28px;align-items:center}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:.82rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--accent);margin:0 0 10px}
h1{font-size:clamp(1.8rem,4vw,2.7rem);line-height:1.2;letter-spacing:-.03em;margin:0 0 14px;text-wrap:balance}
.lead{font-size:1.08rem;color:var(--muted);margin:0 0 18px}
.trust{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px;padding:0;list-style:none}
.trust li{font-size:.84rem;font-weight:600;background:var(--soft);color:var(--ink);padding:5px 11px;border-radius:999px}
.actions{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 22px;border-radius:14px;font-weight:700;text-decoration:none;font-size:.98rem;transition:transform .12s,background .15s}
.btn:active{transform:scale(.98)}
.btn-primary{background:var(--accent);color:#fff}
.btn-primary:hover{background:var(--accent-hover)}
@media(prefers-color-scheme:dark){.btn-primary{color:#0d1a16}}
.btn-secondary{background:var(--paper);border:1px solid var(--line);color:var(--ink)}
.btn-secondary:hover{border-color:var(--accent);color:var(--accent)}
.preview{background:var(--paper);border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:0 12px 30px rgba(15,35,28,.06)}
.preview img{display:block;width:100%;height:auto}
section{padding:28px 0}
.band{background:var(--paper);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
h2{font-size:clamp(1.28rem,2.6vw,1.65rem);letter-spacing:-.02em;margin:0 0 16px}
.vs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}
.vs-card{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:18px 20px}
.vs-old{color:var(--muted);font-size:.92rem;margin:0 0 10px;padding-bottom:10px;border-bottom:1px dashed var(--line)}
.vs-new{margin:0;font-weight:600}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.card{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:18px 20px}
.band .card{background:var(--bg)}
.card h3{font-size:1rem;margin:0 0 6px}
.card p{margin:0;color:var(--muted);font-size:.95rem}
.scenes{display:flex;flex-wrap:wrap;gap:10px;margin:0;padding:0;list-style:none}
.scenes li{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:10px 15px;font-size:.95rem}
.faq{display:grid;gap:12px}
.faq details{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:14px 18px}
.faq summary{cursor:pointer;font-weight:700;list-style:none}
.faq summary::-webkit-details-marker{display:none}
.faq details p{margin:10px 0 0;color:var(--muted)}
.related{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px}
.rel{display:block;text-decoration:none;background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:16px 18px;transition:border-color .15s}
.rel:hover{border-color:var(--accent)}
.rel strong{display:block;font-size:1.02rem;margin-bottom:4px}
.rel span{display:block;font-size:.88rem;color:var(--muted)}
.cat-group{margin:26px 0}
.cat-group h2{font-size:1.2rem;margin-bottom:12px;color:var(--accent)}
.picks-box{background:var(--paper);border:1px solid var(--line);border-radius:20px;padding:22px 24px;margin:22px 0 26px}
.picks-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.picks-head h2{margin:0;font-size:1.3rem}
.picks-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.pick-card{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;gap:12px}
.pick-card strong{display:block;font-size:1.05rem;margin-bottom:4px}
.pick-card p{margin:0;font-size:.9rem;color:var(--muted)}
.pick-actions{display:flex;gap:10px;flex-wrap:wrap;font-size:.86rem;font-weight:700}
.pick-actions a{text-decoration:none;padding:6px 11px;border-radius:10px}
.pick-open{background:var(--accent);color:#fff}
@media(prefers-color-scheme:dark){.pick-open{color:#0d1a16}}
.pick-more{border:1px solid var(--line);background:var(--paper)}
.pick-more:hover{border-color:var(--accent);color:var(--accent)}
.banner-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin:20px 0 28px}
.board-banner{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;background:var(--soft);border:1px solid var(--line);border-radius:20px;padding:20px 24px;text-decoration:none}
.board-banner:hover{border-color:var(--accent)}
.pdf-banner{background:var(--paper);border:1px solid var(--line)}
.board-banner h2{margin:0 0 4px;font-size:1.22rem}
.board-banner p{margin:0;color:var(--muted);font-size:.93rem}
.badge-master{display:inline-block;font-size:.74rem;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--soft);color:var(--accent);margin-inline-start:6px;vertical-align:middle}
footer{border-top:1px solid var(--line);padding:26px 0 38px;color:var(--muted);font-size:.9rem}
.foot{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
.foot a{text-decoration:underline;text-underline-offset:4px}
@media(max-width:760px){.hero{grid-template-columns:1fr;padding-top:26px}}
`;
}

function buildAppPage(app, lang, allApps) {
  const isZh = lang === 'zh-TW';
  const c = copyFor(app, lang);
  const enUrl = `${SITE}about/${app.slug}/`;
  const zhUrl = `${SITE}about/zh-tw/${app.slug}/`;
  const extraLangs = editions[app.slug] || [];
  const extraHreflangs = extraLangs.map(l => `\n  <link rel="alternate" hreflang="${l}" href="${SITE}about/${pathFor(app.slug, l)}">`).join('');
  const extraLangLinks = extraLangs.map(l => `\n        <a href="${SITE}about/${pathFor(app.slug, l)}">${l.toUpperCase()}</a>`).join('');
  const canonical = isZh ? zhUrl : enUrl;
  const altUrl = isZh ? enUrl : zhUrl;
  const baseToAbout = isZh ? '../../' : '../';
  const studio = app.slug === 'typing-studio';
  const liveUrl = `${ORIGIN}${app.slug}/?lang=${lang}`;
  const offlineUrl = `${ORIGIN}${app.slug}/offline.html`;
  const repoUrl = `${GITHUB}${app.slug}`;
  const ogImg = `${SITE}about/cards/${app.slug}.svg`;
  const licenseNote = app.slug.endsWith('-master') ||
    ['chess-brilliant', 'xiangqi-brilliant', 'shogi-brilliant', 'draughts-brilliant', 'gomoku-brilliant', 'hex-brilliant', 'othello-brilliant'].includes(app.slug) ? 'GPL-3.0' : 'MIT';

  const title = studio ? (isZh ? '多語盲打｜注音鍵位練習、指法圖與國小電腦課教案' : 'Typing Studio | Learn Zhuyin on an English keyboard') : isZh
    ? `${c.name}｜免費免安裝、無廣告離線網頁工具 — TaiOne`
    : `${c.name} — Free, Ad-Free Offline Web App | TaiOne`;
  const desc = studio ? c.headline : isZh
    ? `${c.headline} 免安裝、無廣告、開源免費，支援 18 種語言並可下載離線 HTML 單檔永久使用。`
    : `${c.headline} No install, ad-free, open source, free, and downloadable as a standalone offline HTML file.`;

  const faqs = isZh ? [
    c.faq,
    ['真的完全免費、沒有廣告也不需要登入嗎？', `是的。${c.name} 完全免費、零廣告、免註冊帳號，原始碼採 ${licenseNote} 授權公開透明。`],
    ['沒有網路時怎麼離線使用？', '在手機瀏覽器選擇「加入主畫面」即可快取離線使用；或直接點上方「下載離線單檔」存成單一 HTML 檔，完全斷網也能隨時打開。']
  ] : [
    c.faq,
    ['Is it truly free, ad-free, and no sign-up?', `Yes. ${c.name} is 100% free with zero ads, zero login walls, and transparent ${licenseNote} open-source code.`],
    ['How do I use it completely offline?', 'Add it to your phone’s Home Screen, or click “Download offline HTML” above to keep a single standalone HTML file that runs without internet.']
  ];

  const studioLinks = studio ? [
    [liveUrl + '&kb=zhuyin', isZh ? '開始練注音' : 'Practise Zhuyin'],
    [ORIGIN + 'typing-studio/teachers/' + (isZh ? 'zh-tw/' : ''), isZh ? '40 分鐘教案與教材包' : 'Teacher guide'],
    [ORIGIN + 'typing-studio/charts/zh-tw.svg', isZh ? '列印注音指法圖' : 'Printable Zhuyin chart'],
    [ORIGIN + 'typing-studio/guide/', isZh ? '14 天練習課表' : '14-day plan (繁中)'],
    [offlineUrl, isZh ? '另存離線練習檔' : 'Save offline practice'],
    ...(isZh ? [] : [[ORIGIN + 'typing-studio/teachers/zh-tw/', '40-minute lesson (繁中)']])
  ].map(([url, label], index) =>
    `<a class="btn ${index ? 'btn-secondary' : 'btn-primary'}" href="${esc(url)}"${url === offlineUrl ? ' download="typing-studio.html"' : ''}>${esc(label)}</a>`
  ) : [];
  if (studio) {
    faqs[1] = isZh
      ? ['學生需要註冊嗎？', '不用。把練習連結貼到班級網站，學生用電腦開啟即可。第一次上課可以先不派作業。']
      : ['Do students need an account?', 'No. Post the practice link on your class website. Students can open it on a computer and start typing.'];
    faqs[2] = isZh
      ? ['離線可以練什麼？', '若瀏覽器直接開啟離線檔，請另存為 HTML。下載後可在電腦上離線練習打字。多人對戰需要連線，語音需有對應的本機語音包。']
      : ['What works offline?', 'If the file opens in your browser, save it as HTML. Core typing practice works offline. Multiplayer requires internet access. Speech needs an installed voice for that language.'];
  }


  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: c.name,
    url: `${ORIGIN}${app.slug}/`,
    applicationCategory: studio ? "EducationalApplication" : ['twoPlayer','cardGames','partyGames','originalGames','puzzles','retroGames'].includes(app.cat) ? 'GameApplication' : 'UtilitiesApplication',
    operatingSystem: 'Any (iOS, Android, Windows, macOS, Linux)',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Person', name: 'TaiOne', url: ORIGIN },
    inLanguage: ['en','zh-TW','zh-CN','ja','ko','es','pt','fr','de','it','ru','tr','ar','hi','bn','id','vi','th'],
    description: desc,
    image: ogImg
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };

  const related = studio ? ["typing-test-zh", "typing-test-en"].map(slug => allApps.find(x => x.slug === slug)).filter(Boolean) : allApps
    .filter(x => x.slug !== app.slug && x.cat === app.cat)
    .concat(allApps.filter(x => x.slug !== app.slug && x.cat !== app.cat))
    .slice(0, 4);

  const trustItems = studio ? (isZh ? ["免費", "無廣告", "免註冊", "核心練習可離線"] : ["Free", "Ad-free", "No sign-up", "Offline practice"]) : isZh
    ? ['免安裝', '無廣告', '開源', '免費', '可自行下載離線使用']
    : ['No install', 'Ad-free', 'Open source', 'Free', 'Downloadable offline HTML'];

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="author" content="TaiOne">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="keywords" content="${esc(c.keywords)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="zh-Hant" href="${zhUrl}">${extraHreflangs}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TaiOne · webApps">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${ogImg}">
  <link rel="icon" href="${baseToAbout}../icons/app-192.png">
  <link rel="stylesheet" href="${baseToAbout}style.css">${isZh ? '' : '\n  <script defer src="' + baseToAbout + 'route.js"></script>'}
  <meta name="editorial-guide" content="${esc(app.slug)}">
  <script type="application/ld+json">${JSON.stringify(appLd)}</script>
  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</head>
<body${studio ? ' class="studio"' : ''}>
  <header>
    <div class="wrap bar">
      <a class="brand" href="${isZh ? `${SITE}about/zh-tw/` : `${SITE}about/`}">
        <span>TaiOne · webApps</span>
      </a>
      <nav class="nav-links" aria-label="${isZh ? '導覽' : 'Navigation'}">
        <a href="${SITE}?lang=${lang}">${isZh ? '全部工具目錄' : 'App directory'}</a>${extraLangLinks}
        <a href="${isZh ? `${SITE}about/zh-tw/pdf-tools/` : `${SITE}about/pdf-tools/`}">📄 ${isZh ? 'PDF 專區' : 'PDF Suite'}</a>
        <a href="${isZh ? `${SITE}about/zh-tw/board-games/` : `${SITE}about/board-games/`}">♟ ${isZh ? '離線棋院' : 'Board & Chess'}</a>
        <a href="${isZh ? `${SITE}about/zh-tw/` : `${SITE}about/`}">${isZh ? '所有介紹頁' : 'All guides'}</a>
        <a href="${altUrl}" hreflang="${isZh ? 'en' : 'zh-Hant'}">${isZh ? 'English' : '繁體中文'}</a>
      </nav>
    </div>
  </header>

  <main>
    <div class="wrap hero">
      <div>
        <p class="eyebrow">${esc(c.catLabel)} · ${studio ? (isZh ? '電腦與實體鍵盤' : 'Computer + physical keyboard') : esc(app.version) + ' · ' + licenseNote}</p>
        <h1>${esc(c.name)}</h1>
        <p class="lead">${esc(c.headline)}</p>
        <ul class="trust">${trustItems.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="actions">
          ${studio ? studioLinks.slice(0, 2).join('\n          ') : `<a class="btn btn-primary" href="${liveUrl}">▶ ${isZh ? '立即開啟使用' : 'Open tool now'}</a>
          <a class="btn btn-secondary" href="${offlineUrl}" download="${app.slug}.html">⬇ ${isZh ? '下載離線單檔 HTML' : 'Download offline HTML'}</a>`}
        </div>
      </div>
      <div class="preview">
        <img src="${baseToAbout}cards/${app.slug}.svg" width="1200" height="630" alt="${esc(c.name)} — ${esc(c.summary)}">
      </div>
    </div>

    <section class="band">
      <div class="wrap">
        <h2>${studio ? (isZh ? '上課前先試這兩件事' : 'Before your first lesson') : isZh ? '它解決了什麼問題？' : 'What problem does it solve?'}</h2>
        <div class="vs-grid">
          ${c.problem.map(([oldWay, newWay]) => `<div class="vs-card"><p class="vs-old">${studio ? '' : isZh ? '常見困擾：' : 'Usual hassle: '}${esc(oldWay)}</p><p class="vs-new">${studio ? '' : isZh ? 'TaiOne 解法：' : 'With ' + esc(c.name) + ': '}${esc(newWay)}</p></div>`).join('\n          ')}
        </div>
      </div>
    </section>
${studio ? `    <section>
      <div class="wrap">
        <h2>${isZh ? '教學與自學資源' : 'Classroom and study resources'}</h2>
        <div class="actions">${studioLinks.slice(2).join('\n          ')}</div>
      </div>
    </section>` : ''}
    <section>
      <div class="wrap">
        <h2>${studio ? (isZh ? '從鍵位練習到課後作業' : 'From practice to homework') : isZh ? '最大賣點與特色' : 'Why people love it'}</h2>
        <div class="cards">
          ${c.highlights.map((h, i) => `<div class="card"><h3>0${i + 1}</h3><p>${esc(h)}</p></div>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        <h2>${studio ? (isZh ? '在教室和家裡怎麼練' : 'Practice tips for class and home') : isZh ? '最適合這些使用情境' : 'Best used for'}</h2>
        <ul class="scenes">
          ${c.scenarios.map(s => `<li>${esc(s)}</li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section>
      <div class="wrap">
        <h2>${isZh ? '常見問題' : 'Frequently asked questions'}</h2>
        <div class="faq">
          ${faqs.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        <h2>${isZh ? '你可能也會喜歡' : 'More free tools by TaiOne'}</h2>
        <div class="related">
          ${related.map(r => {
            const rUrl = isZh ? `${SITE}about/zh-tw/${r.slug}/` : `${SITE}about/${r.slug}/`;
            return `<a class="rel" href="${rUrl}"><strong>${esc(isZh ? r.nameZh : r.nameEn)}</strong><span>${esc(isZh ? r.sumZh : r.sumEn)}</span></a>`;
          }).join('\n          ')}
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap foot">
      <span>TaiOne · Taiwan — ${isZh ? '如果這些小工具讓你的日常更順手，希望你也多喜歡台灣一點。' : 'TaiOne sounds like Taiwan. Hope these little tools make your day easier.'}</span>
      <span><a href="${repoUrl}">GitHub (${licenseNote}) ↗</a> · <a href="${ORIGIN}">BlinkView &amp; All Projects ↗</a></span>
    </div>
  </footer>
</body>
</html>
`;
}

function buildHubPage(lang, allApps, directoryGroups) {
  const isZh = lang === 'zh-TW';
  const enUrl = `${SITE}about/`;
  const zhUrl = `${SITE}about/zh-tw/`;
  const canonical = isZh ? zhUrl : enUrl;
  const altUrl = isZh ? enUrl : zhUrl;
  const baseToAbout = isZh ? '../' : './';
  const title = isZh
    ? `TaiOne ${allApps.length} 款免費網頁工具介紹總覽｜免安裝、無廣告、開源離線`
    : `All ${allApps.length} Free Offline Web Apps by TaiOne — Product Guides`;
  const desc = isZh
    ? `瀏覽 TaiOne 全系列 ${allApps.length} 款免費開源網頁工具的特色、解決的問題與離線單檔下載方式：免安裝、無廣告、18 國語言。`
    : `Explore all ${allApps.length} free, ad-free, open-source browser tools by TaiOne. Read what each tool solves, try it instantly, or download offline HTML.`;

  const bySlug = new Map(allApps.map(a => [a.slug, a]));
  const picksHtml = AUTHOR_PICKS.map(p => {
    const a = bySlug.get(p.slug);
    if (!a) return '';
    const hrefGuide = isZh ? `${SITE}about/zh-tw/${a.slug}/` : `${SITE}about/${a.slug}/`;
    const hrefLive = `${ORIGIN}${a.slug}/?lang=${lang}`;
    return `<div class="pick-card"><div><strong>${esc(isZh ? a.nameZh : a.nameEn)}</strong><p>${esc(p[lang])}</p></div><div class="pick-actions"><a class="pick-open" href="${hrefLive}">▶ ${isZh ? '立即開啟' : 'Open'}</a><a class="pick-more" href="${hrefGuide}">${isZh ? '看介紹' : 'Guide'}</a></div></div>`;
  }).filter(Boolean).join('');

  const retroHref = './retro-games/';
  const retroCount = directoryGroups.retroGames.length;
  const boardApps = allApps.filter(a => a.cat === 'twoPlayer');
  const masterCount = boardApps.filter(a => a.slug.endsWith('-master')).length;
  const boardHref = isZh ? `${SITE}about/zh-tw/board-games/` : `${SITE}about/board-games/`;
  const pdfHref = isZh ? `${SITE}about/zh-tw/pdf-tools/` : `${SITE}about/pdf-tools/`;
  const pdfCount = [...PDF_CORE_SLUGS, ...PDF_SUPPORT_SLUGS].filter(s => bySlug.has(s)).length;

  const sections = Object.entries(directoryGroups)
    .map(([cat, slugs]) => {
      const list = slugs.map(s => bySlug.get(s)).filter(Boolean);
      if (!list.length) return '';
      const catTitle = (CATEGORY_LABELS[cat] || CATEGORY_LABELS.other)[lang];
      return `<section class="cat-group"><h2>${esc(catTitle)} (${list.length})</h2><div class="related">${list.map(a => {
        const href = isZh ? `${SITE}about/zh-tw/${a.slug}/` : `${SITE}about/${a.slug}/`;
        return `<a class="rel" href="${href}"><strong>${esc(isZh ? a.nameZh : a.nameEn)}</strong><span>${esc(isZh ? a.sumZh : a.sumEn)}</span></a>`;
      }).join('')}</div></section>`;
    }).join('\n');

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    url: canonical,
    description: desc,
    creator: { '@type': 'Person', name: 'TaiOne', url: ORIGIN }
  };

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="author" content="TaiOne">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="zh-Hant" href="${zhUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TaiOne · webApps">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <link rel="icon" href="${baseToAbout}../icons/app-192.png">
  <link rel="stylesheet" href="${baseToAbout}style.css">${isZh ? '' : '\n  <script defer src="' + baseToAbout + 'route.js"></script>'}
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
  <header>
    <div class="wrap bar">
      <a class="brand" href="${SITE}?lang=${lang}">TaiOne · webApps</a>
      <nav class="nav-links">
        <a href="${SITE}?lang=${lang}">${isZh ? '快速工具清單' : 'Quick directory'}</a>
        <a href="${pdfHref}">📄 ${isZh ? 'PDF 專區' : 'PDF Suite'}</a>
        <a href="${retroHref}">${isZh ? '懷舊小遊戲' : 'Retro Mini-Games'}</a>
        <a href="${boardHref}">♟ ${isZh ? '離線棋院' : 'Board & Chess'}</a>
        <a href="${ORIGIN}">${isZh ? 'BlinkView 與所有專案' : 'BlinkView & Home'}</a>
        <a href="${altUrl}" hreflang="${isZh ? 'en' : 'zh-Hant'}">${isZh ? 'English' : '繁體中文'}</a>
      </nav>
    </div>
  </header>
  <main class="wrap" style="padding-top:34px;padding-bottom:44px">
    <p class="eyebrow">TAIONE · ${allApps.length} ${isZh ? '款免費工具' : 'FREE WEB APPS'}</p>
    <h1>${isZh ? '日常用得到的工具，一家人玩得起勁的小遊戲' : 'Tools for everyday tasks and games to share'}</h1>
    <p class="lead">${isZh ? '免安裝 無廣告 開源 免費 可自行下載離線使用。點選任一款工具查看特色介紹、使用情境與離線單檔下載。' : 'No install · Ad-free · Open source · Free · Downloadable for offline use. Pick any tool to see what it solves and try it instantly.'}</p>
    <a class="board-banner" style="margin:1.5rem 0;background:#182039;color:#fff" href="${retroHref}">
      <div>
        <h2 style="color:#ffdb77">${isZh ? '懷舊小遊戲' : 'Retro Mini-Games'} (${retroCount})</h2>
        <p style="color:#fff">${isZh ? '把 50 年電玩史裝進手機與電腦。從夜市彈珠台開始，和孩子一人玩一局，聊聊你小時候在哪裡玩、怎麼玩。' : 'Explore 50 years of video game history on your phone or computer. Start with night market pinball and take turns with your kids. Where did you first play?'}</p>
      </div>
      <span class="btn btn-primary">${isZh ? '挑一款一起玩' : 'Pick a game'} →</span>
    </a>
    <section class="picks-box" aria-labelledby="picks-title">
      <div class="picks-head">
        <h2 id="picks-title">★ ${isZh ? '作者精選推薦（TaiOne’s Picks）' : 'TaiOne’s Picks — Start Here'}</h2>
        <span style="font-size:.88rem;color:var(--muted)">${isZh ? `第一次來？先玩這 ${AUTHOR_PICKS.length} 款最代表性的作品` : `New here? Try these ${AUTHOR_PICKS.length} favorites first`}</span>
      </div>
      <div class="picks-grid">${picksHtml}</div>
    </section>
    <div class="banner-grid">
      <a class="board-banner pdf-banner" href="${pdfHref}">
        <div>
          <h2>📄 ${isZh ? `零上傳 PDF 與文件專區（${pdfCount} 款工具）` : `Zero-Upload PDF & Document Suite (${pdfCount} tools)`}</h2>
          <p>${isZh ? '合併拆分、簽名蓋透明紅章、證件 A4 1:1 排版、打碼瘦身——拔掉網路線一樣跑，合約與身分證絕不上傳。' : 'Merge, split, sign PDFs, lay out 1:1 ID sheets, redact and shrink images — 100% locally with zero uploads.'}</p>
        </div>
        <span class="btn btn-primary">${isZh ? '進入 PDF 專區 →' : 'Open PDF Suite →'}</span>
      </a>
      <a class="board-banner" href="${boardHref}">
        <div>
          <h2>♟ ${isZh ? `TaiOne 離線棋院（共 ${boardApps.length} 款棋類）` : `TaiOne Offline Board & Chess Hall (${boardApps.length} games)`}</h2>
          <p>${isZh ? `包含 ${masterCount} 款世界冠軍級 WASM/NNUE 特級大師引擎與多款經典桌遊，支援打譜、擺殘局與 QR P2P 對戰。` : `Includes ${masterCount} world-champion WASM/NNUE grandmaster engines plus classic board duels — 100% offline.`}</p>
        </div>
        <span class="btn btn-primary">${isZh ? '進入離線棋院 →' : 'Explore Board Hall →'}</span>
      </a>
    </div>
    ${sections}
  </main>
  <footer>
    <div class="wrap foot">
      <span>© 2026 TaiOne · Taiwan</span>
      <span><a href="${SITE}?lang=${lang}">${isZh ? '返回工具目錄' : 'Back to directory'}</a> · <a href="${ORIGIN}">peterkuo.github.io</a></span>
    </div>
  </footer>
</body>
</html>
`;
}

function buildBoardHallPage(lang, allApps) {
  const isZh = lang === 'zh-TW';
  const enUrl = `${SITE}about/board-games/`;
  const zhUrl = `${SITE}about/zh-tw/board-games/`;
  const canonical = isZh ? zhUrl : enUrl;
  const altUrl = isZh ? enUrl : zhUrl;
  const baseToAbout = isZh ? '../../' : '../';
  const boardApps = allApps.filter(a => a.cat === 'twoPlayer');
  const masters = boardApps.filter(a => a.slug.endsWith('-master'));
  const brilliant = boardApps.filter(a => a.slug.endsWith('-brilliant'));
  const classics = boardApps.filter(a => !/-(master|brilliant)$/.test(a.slug));

  const title = isZh
    ? `TaiOne 離線棋院｜${boardApps.length} 款免費無廣告棋類與世界冠軍級 AI 引擎`
    : `TaiOne Offline Board & Chess Hall — ${boardApps.length} Free Ad-Free Games & Grandmaster AI`;
  const desc = isZh
    ? `免費、無廣告、100% 離線的網頁棋院：收錄 ${masters.length} 款特級大師、${brilliant.length} 款愛出奇招的妙手大師與 ${classics.length} 款經典棋類對決，支援名局打譜、擺殘局、P2P QR 對戰與單檔下載。`
    : `Play ${boardApps.length} board games including ${brilliant.length} playful Brilliant opponents and ${masters.length} world-champion WASM/NNUE grandmaster engines 100% offline with zero ads, P2P QR rooms, and standalone HTML downloads.`;

  const renderCard = a => {
    const guideHref = isZh ? `${SITE}about/zh-tw/${a.slug}/` : `${SITE}about/${a.slug}/`;
    const liveHref = `${ORIGIN}${a.slug}/?lang=${lang}`;
    const isMaster = a.slug.endsWith('-master');
    const badge = isMaster ? `<span class="badge-master">${isZh ? '特級大師引擎' : 'Grandmaster AI'}</span>` : '';
    return `<div class="pick-card"><div><strong>${esc(isZh ? a.nameZh : a.nameEn)}${badge}</strong><p>${esc(isZh ? a.sumZh : a.sumEn)}</p></div><div class="pick-actions"><a class="pick-open" href="${liveHref}">▶ ${isZh ? '開始下棋' : 'Play now'}</a><a class="pick-more" href="${guideHref}">${isZh ? '查看介紹' : 'Guide'}</a></div></div>`;
  };

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    url: canonical,
    description: desc,
    creator: { '@type': 'Person', name: 'TaiOne', url: ORIGIN }
  };

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="author" content="TaiOne">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="keywords" content="${isZh ? '免費離線象棋, 西洋棋 Stockfish, 五子棋 Rapfi, 黑白棋 Egaroucid, 免費棋類網頁, 無廣告桌遊, TaiOne' : 'free offline chess, Stockfish 19 browser, Pikafish Xiangqi, Egaroucid Othello, Rapfi Gomoku, offline board games, TaiOne'}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="zh-Hant" href="${zhUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TaiOne · Offline Board Hall">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <link rel="icon" href="${baseToAbout}../icons/app-192.png">
  <link rel="stylesheet" href="${baseToAbout}style.css">${isZh ? '' : '\n  <script defer src="' + baseToAbout + 'route.js"></script>'}
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
  <header>
    <div class="wrap bar">
      <a class="brand" href="${isZh ? `${SITE}about/zh-tw/` : `${SITE}about/`}">TaiOne · ${isZh ? '離線棋院' : 'Board Hall'}</a>
      <nav class="nav-links">
        <a href="${SITE}?lang=${lang}">${isZh ? '全部工具目錄' : 'App directory'}</a>
        <a href="${isZh ? `${SITE}about/zh-tw/pdf-tools/` : `${SITE}about/pdf-tools/`}">📄 ${isZh ? 'PDF 專區' : 'PDF Suite'}</a>
        <a href="${isZh ? `${SITE}about/zh-tw/` : `${SITE}about/`}">${isZh ? '所有介紹頁' : 'All guides'}</a>
        <a href="${altUrl}" hreflang="${isZh ? 'en' : 'zh-Hant'}">${isZh ? 'English' : '繁體中文'}</a>
      </nav>
    </div>
  </header>
  <main class="wrap" style="padding-top:34px;padding-bottom:44px">
    <p class="eyebrow">TAIONE BOARD &amp; CHESS HALL · ${boardApps.length} ${isZh ? '款免費棋類' : 'OFFLINE GAMES'}</p>
    <h1>${isZh ? '把世界冠軍級 AI 棋院，裝進你的瀏覽器與離線檔案' : 'World-champion AI board games — 100% offline in your browser'}</h1>
    <p class="lead">${isZh ? '統一護眼木紋介面、L1–L6 棋力分級、名局打譜、自由擺殘局、免帳號 QR Code P2P 對戰。免安裝 無廣告 開源 免費 可自行下載離線使用。' : 'Calm wood boards, 6 calibrated AI levels, classic game replay, endgame setup, and account-free QR P2P play. No install · Ad-free · Open source · Free · Downloadable offline HTML.'}</p>

    <section class="cat-group">
      <h2>🏆 ${isZh ? `特級大師重引擎系列（${masters.length} 款 · WASM / NNUE · GPL-3.0）` : `Grandmaster Engine Series (${masters.length} · WASM / NNUE · GPL-3.0)`}</h2>
      <p style="color:var(--muted);margin:-6px 0 14px">${isZh ? '對標人類天花板棋力，直接在手機與電腦本地執行神經網路引擎，免伺服器、搭飛機斷網照樣全速覆盤。' : 'Human-ceiling neural engines running locally in WebAssembly — zero server needed, even in airplane mode.'}</p>
      <div class="picks-grid">${masters.map(renderCard).join('')}</div>
    </section>
    <section class="cat-group">
      <h2>${isZh ? '妙手大師' : 'Brilliant Moves'}</h2>
      <p>${isZh ? '這群大師有點貪玩，特別愛找出人意料的妙手。輪到你，猜得出它在打什麼主意嗎？' : 'These playful opponents go looking for surprising moves. Can you spot what they’re up to?'}</p>
      <div class="picks-grid">${brilliant.map(renderCard).join('')}</div>
    </section>

    <section class="cat-group">
      <h2>♟ ${isZh ? `經典輕量棋類與雙人對決（${classics.length} 款 · MIT 開源）` : `Classic Lightweight Board Games & Duels (${classics.length} · MIT)`}</h2>
      <p style="color:var(--muted);margin:-6px 0 14px">${isZh ? '檔案極小、一秒開啟，同樣具備 6 級 AI、名局打譜與離線單檔保存。' : 'Ultra-lightweight instant loading with 6 AI tiers, classic studies, and single-file offline export.'}</p>
      <div class="picks-grid">${classics.map(renderCard).join('')}</div>
    </section>
  </main>
  <footer>
    <div class="wrap foot">
      <span>© 2026 TaiOne · Taiwan</span>
      <span><a href="${isZh ? `${SITE}about/zh-tw/` : `${SITE}about/`}">${isZh ? '瀏覽所有工具介紹' : 'All product guides'}</a> · <a href="${SITE}?lang=${lang}">${isZh ? '返回工具目錄' : 'App directory'}</a></span>
    </div>
  </footer>
</body>
</html>
`;
}

function buildPdfSuitePage(lang, allApps) {
  const isZh = lang === 'zh-TW';
  const enUrl = `${SITE}about/pdf-tools/`;
  const zhUrl = `${SITE}about/zh-tw/pdf-tools/`;
  const canonical = isZh ? zhUrl : enUrl;
  const altUrl = isZh ? enUrl : zhUrl;
  const baseToAbout = isZh ? '../../' : '../';
  const bySlug = new Map(allApps.map(a => [a.slug, a]));
  const coreApps = PDF_CORE_SLUGS.map(s => bySlug.get(s)).filter(Boolean);
  const supportApps = PDF_SUPPORT_SLUGS.map(s => bySlug.get(s)).filter(Boolean);
  const total = coreApps.length + supportApps.length;

  const title = isZh
    ? '零上傳 PDF 與文件專區｜免費離線合併、簽名蓋章、證件 A4 排版 — TaiOne'
    : 'Zero-Upload PDF & Document Suite — Free Offline Merge, Sign & Print | TaiOne';
  const desc = isZh
    ? '拔掉網路線也能跑的免費 PDF 與證件文件工具：合併拆分、手寫簽名＋透明紅印章、身分證收據 A4 1:1 排版、截圖打碼與批次壓圖。100% 本機處理、無次數限制、零浮水印。'
    : 'Free, ad-free, 100% local PDF and document tools by TaiOne. Merge, split, sign PDFs, lay out 1:1 ID & receipt sheets, redact screenshots, and compress image batches with zero cloud uploads.';

  const renderCard = a => {
    const guideHref = isZh ? `${SITE}about/zh-tw/${a.slug}/` : `${SITE}about/${a.slug}/`;
    const liveHref = `${ORIGIN}${a.slug}/?lang=${lang}`;
    return `<div class="pick-card"><div><strong>${esc(isZh ? a.nameZh : a.nameEn)}</strong><p>${esc(isZh ? a.sumZh : a.sumEn)}</p></div><div class="pick-actions"><a class="pick-open" href="${liveHref}">▶ ${isZh ? '立即使用' : 'Open tool'}</a><a class="pick-more" href="${guideHref}">${isZh ? '查看介紹' : 'Guide'}</a></div></div>`;
  };

  const faqs = isZh ? [
    ['真的沒有把我的合約、身分證或 PDF 上傳到伺服器嗎？怎麼驗證？', '100% 沒有上傳！最簡單也最硬核的驗證方法：打開工具網頁後，直接拔掉電腦網路線或把手機切成飛航模式，你會發現合併、簽名、去背印章與匯出 PDF 依然全速正常運作。'],
    ['跟 iLovePDF、Smallpdf 等常見線上 PDF 網站有什麼差別？', '沒有每日免費次數上限、不強迫註冊登入、不在你的文件上偷蓋工具浮水印、零廣告，而且所有檔案都在你的本機瀏覽器內完成處理，完全免除雲端個資外洩風險。'],
    ['可以在手機上排版證件、簽完 PDF 再拿去超商（ibon / FamiPort）列印嗎？', '可以！用「影印台紙」將身分證正反面或收據排成 1:1 實尺寸 A4 PDF 並加上「僅供某用途」防盜浮水印，或用「本地簽名」簽好合約後直接存成標準 PDF 即可列印或寄出。']
  ] : [
    ['How can I verify my contracts and IDs are never uploaded to a server?', 'Open any tool here, then turn on Airplane Mode or disconnect Wi-Fi. Merging, signing, transparent stamping, watermarking, and PDF export all keep working at full speed — proving 100% local execution.'],
    ['How is this different from iLovePDF or Smallpdf?', 'Zero cloud uploads, zero daily task caps, zero forced sign-ups, zero tool watermarks, and zero ads — plus you can press Ctrl+S to save any tool as a standalone offline HTML file.'],
    ['Does it work on phones, tablets, and computers?', 'Yes! Every tool runs in Safari, Chrome, Edge, or Firefox across iOS, Android, Windows, macOS, and Linux — and you can also pair them with BlinkView for ultra-fast Windows PDF reading and text search.']
  ];

  const colLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    url: canonical,
    description: desc,
    creator: { '@type': 'Person', name: 'TaiOne', url: ORIGIN }
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="author" content="TaiOne">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="keywords" content="${isZh ? '免費 PDF 合併 離線, 線上 PDF 簽名 免上傳, 透明紅印章去背, 身分證影印 A4 排版, 零上傳 PDF 工具, 取代 iLovePDF, TaiOne' : 'free offline PDF merger, sign PDF locally no upload, private PDF tools, iLovePDF offline alternative, A4 ID card print layout, TaiOne'}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="zh-Hant" href="${zhUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TaiOne · Zero-Upload PDF Suite">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <link rel="icon" href="${baseToAbout}../icons/app-192.png">
  <link rel="stylesheet" href="${baseToAbout}style.css">${isZh ? '' : '\n  <script defer src="' + baseToAbout + 'route.js"></script>'}
  <script type="application/ld+json">${JSON.stringify(colLd)}</script>
  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</head>
<body>
  <header>
    <div class="wrap bar">
      <a class="brand" href="${isZh ? `${SITE}about/zh-tw/` : `${SITE}about/`}">TaiOne · ${isZh ? '零上傳 PDF 專區' : 'Zero-Upload PDF Suite'}</a>
      <nav class="nav-links">
        <a href="${SITE}?lang=${lang}">${isZh ? '全部工具目錄' : 'App directory'}</a>
        <a href="${isZh ? `${SITE}about/zh-tw/board-games/` : `${SITE}about/board-games/`}">♟ ${isZh ? '離線棋院' : 'Board & Chess'}</a>
        <a href="${isZh ? `${SITE}about/zh-tw/` : `${SITE}about/`}">${isZh ? '所有介紹頁' : 'All guides'}</a>
        <a href="${altUrl}" hreflang="${isZh ? 'en' : 'zh-Hant'}">${isZh ? 'English' : '繁體中文'}</a>
      </nav>
    </div>
  </header>
  <main class="wrap" style="padding-top:34px;padding-bottom:44px">
    <p class="eyebrow">ZERO-UPLOAD PDF &amp; DOCUMENT SUITE · ${total} ${isZh ? '款本機工具' : 'LOCAL TOOLS'}</p>
    <h1>${isZh ? '拔掉網路線也能跑——你的合約與身分證，永遠不該上傳到不明網站' : 'Unplug your Wi-Fi and it still runs — your contracts and IDs never leave your device'}</h1>
    <p class="lead">${isZh ? '免安裝 無廣告 開源 免費 可自行下載離線使用。無每日次數限制、不偷蓋浮水印，全程在瀏覽器本機完成 PDF 合併、簽名蓋章與證件排版。' : 'No install · Ad-free · Open source · Free · Downloadable offline HTML. Merge, split, sign PDFs, and prepare 1:1 print sheets locally with zero limits or watermarks.'}</p>

    <section class="cat-group">
      <h2>📄 ${isZh ? `核心 PDF 與證件列印工具（${coreApps.length} 款）` : `Core PDF, Signing & Print Layout (${coreApps.length})`}</h2>
      <p style="color:var(--muted);margin:-6px 0 14px">${isZh ? '處理合約、報稅單據、身分證影本與日常 PDF 最痛的三大步驟，全在你的裝置本地完成。' : 'The three most private document tasks — merging/splitting, signing/stamping, and 1:1 ID/receipt print layout — 100% local.'}</p>
      <div class="picks-grid">${coreApps.map(renderCard).join('')}</div>
    </section>

    <section class="cat-group">
      <h2>🛡️ ${isZh ? `文件去敏、圖片瘦身與閱讀輔助（${supportApps.length} 款）` : `Redaction, Batch Shrinking & Study Aids (${supportApps.length})`}</h2>
      <p style="color:var(--muted);margin:-6px 0 14px">${isZh ? '把截圖打碼去 EXIF、百張圖片先瘦身再合成 PDF，每一環都不經雲端。' : 'Redact screenshots, strip EXIF, and shrink large photo batches before assembling your final PDF.'}</p>
      <div class="picks-grid">${supportApps.map(renderCard).join('')}</div>
    </section>

    <section class="cat-group">
      <a class="board-banner" href="${ORIGIN}BlinkView/${isZh ? 'zh-TW/' : ''}">
        <div>
          <h2>⚡ ${isZh ? '桌面加值：BlinkView 閃視（Windows 高速 PDF 與看圖軟體）' : 'Desktop Bonus: BlinkView (Fast Windows PDF & Photo Viewer)'}</h2>
          <p>${isZh ? '免安裝開源 Windows 桌面軟體，支援高速開啟大型 PDF、原文全文搜尋（F3 跳轉）與漫畫連續捲動。' : 'Free, open-source portable Windows viewer with instant PDF browsing, full-text search (F3), and smooth scrolling.'}</p>
        </div>
        <span class="btn btn-primary">${isZh ? '前往 BlinkView →' : 'Get BlinkView →'}</span>
      </a>
    </section>

    <section class="cat-group">
      <h2>${isZh ? '常見問題（隱私與離線驗證）' : 'Frequently Asked Questions'}</h2>
      <div class="faq">
        ${faqs.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ')}
      </div>
    </section>
  </main>
  <footer>
    <div class="wrap foot">
      <span>© 2026 TaiOne · Taiwan</span>
      <span><a href="${isZh ? `${SITE}about/zh-tw/` : `${SITE}about/`}">${isZh ? '瀏覽所有工具介紹' : 'All product guides'}</a> · <a href="${SITE}?lang=${lang}">${isZh ? '返回工具目錄' : 'App directory'}</a></span>
    </div>
  </footer>
</body>
</html>
`;
}

function buildSitemapXml(allApps) {
  const langs = ['en','zh-TW','zh-CN','ja','ko','es','pt','fr','de','it','ru','tr','ar','hi','bn','id','vi','th'];
  const urls = [
    SITE,
    ...langs.map(l => `${SITE}?lang=${l}`),
    `${SITE}about/`,
    `${SITE}about/zh-tw/`,
    `${SITE}about/board-games/`,
    `${SITE}about/zh-tw/board-games/`,
    `${SITE}about/pdf-tools/`,
    `${SITE}about/zh-tw/pdf-tools/`,
    `${SITE}about/retro-games/`,
    `${SITE}about/zh-tw/retro-games/`,
    ...regionalPaths(allApps, true).map(p => SITE + 'about/' + p),
    ...allApps.flatMap(a => [`${SITE}about/${a.slug}/`, `${SITE}about/zh-tw/${a.slug}/`]),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
}

// These published documents own their copy, dated evidence and interactive examples.
export const editorialGuides = new Set([
  'uk-universal-credit',
  'uk-carer-earnings',
  'vn-bhyt-family',
  'uk-paye-net',
  'th-sso-pension',
  'pl-dodatek-mieszkanie',
  'ph-minwage-audit',
  'nz-public-holiday',
  'nz-pie-fif-tax',
  'nz-accommodation-js',
  'nl-zonnepanelen',
  'mx-imss-familia',
  'mx-horas-extra',
  'jp-tedori-calc',
  'jp-hoken-retire',
  'in-medicine-ceiling',
  'in-freelance-presumptive',
  'ie-myfuturefund',
  'hk-care-voucher',
  'hk-working-family',
  'hk-fdh-helper',
  'fr-prime-activite',
  'ch-ahv-13',
  'ca-on-overtime',
  'ca-grocery-cwb',
  'be-groeipakket',
  'au-retail-award',
  'au-rent-assistance',
  'au-payg-net',
  'topdown-quest',
  'taiko-tap',
  'mini-town',
  'air-hockey',
  'line-claim',
  'street-brawl',
  'pixel-rpg',
  'retro-pairs',
  'rope-swing',
  'excite-hill',
  'qbert-hop',
  'centi-grid',
  'lunar-pad',
  'bubble-trap',
  'pixel-fighter',
  'wire-loop',
  'whack-mole',
  'simon-tone',
  'missile-guard',
  'uk-iht-inheritance',
  'jump-world',
  'duck-target',
  'bomb-grid',
  'dig-tunnel',
  'barrel-climb',
  'maze-chomp',
  'star-rocks',
  'pong-72',
  'side-viper',
  'sky-raider',
  'tank-bastion',
  'slime-volley',
  'bubble-pop',
  'gold-claw',
  'tile-2048',
  'critter-swap',
  'pocket-pet',
  'defrag-98',
  'money-script',
  'rest-deficit',
  'goldfish-net',
  'six-frames',
  'attachment-style',
  'salvo-dos',
  'melody-dictation',
  'mode-palette',
  'interval-ear',
  'chord-ear',
  'scale-keys',
  'harmonic-lab',
  'optical-prism',
  'sport-muscle-map',
  'tensegrity-table',
  'ae-customs-import',
  'ae-dewa-bill',
  'ae-dld-buy',
  'ae-ejari-chiller',
  'ae-epg-size',
  'ae-golden-visa',
  'ae-gratuity-eos',
  'ae-iloe-salary',
  'ae-maternity-sick',
  'ae-nol-pass',
  'ae-ot-leave',
  'ae-rera-rent',
  'ae-traffic-salik',
  'ae-vat-corp',
  'align-dial',
  'amazons',
  'angle-bench',
  'apr-lab',
  'at-abfertigung',
  'at-brutto-netto',
  'at-familienbonus',
  'at-kaufnebenkosten',
  'at-kinderbetreuungsgeld',
  'at-kuendigung',
  'at-miet-kaution',
  'at-nova-car',
  'at-pendlerpauschale',
  'at-post-paket',
  'at-rezeptgebuehr',
  'at-strom-snap',
  'at-svs-epu',
  'atelier-notes',
  'au-abn-bas',
  'au-auspost-size',
  'au-bond-notice',
  'au-ccs-cost',
  'au-hecs-help',
  'au-leave-loading',
  'au-medicare-mls',
  'au-negative-gear',
  'au-parental-pay',
  'au-redundancy-pay',
  'au-solar-dmo',
  'au-stamp-duty',
  'au-super-tax',
  'audio-speed',
  'audio-trim',
  'auto-echo',
  'backgammon',
  'backgammon-master',
  'balance-beam',
  'batch-pix',
  'batch-renamer',
  'battleship',
  'be-atn-car',
  'be-bpost-size',
  'be-bruto-netto',
  'be-btw-freelance',
  'be-ecocheque-meal',
  'be-flex-train',
  'be-huur-index',
  'be-kadastraal-ov',
  'be-kinderopvang',
  'be-maximumfactuur',
  'be-opzeg-notice',
  'be-ouderschapsverlof',
  'be-registratie',
  'be-vakantiegeld',
  'beam-daily',
  'beat-echo',
  'before-after-wipe',
  'belote',
  'big-text-board',
  'big-two',
  'bill-split',
  'bingo-cage',
  'blackbox-bomb',
  'blackjack',
  'blind-arrow',
  'blind-tempo',
  'blind-ten',
  'block-blast-zen',
  'block-zen',
  'booth-caliper',
  'bounce-grid',
  'bp-log',
  'bp-logbook',
  'br-aluguel-igpm',
  'br-clt-vs-pj',
  'br-correios-size',
  'br-decimo-terceiro',
  'br-ferias-calc',
  'br-fgts-saque',
  'br-inss-irrf',
  'br-itbi-buy',
  'br-mei-das',
  'br-remessa-conforme',
  'br-rescisao',
  'br-vale-transporte',
  'brain-pulse',
  'breakfast-rush',
  'breath-halo',
  'breath-pacer',
  'bridge',
  'brim-drop',
  'buy-vs-rent',
  'ca-ccb-check',
  'ca-cpp-oas',
  'ca-cwelcc-childcare',
  'ca-dental-gap',
  'ca-ei-parental',
  'ca-gst-hst',
  'ca-land-transfer',
  'ca-post-box',
  'ca-pr-citizenship',
  'ca-prov-tax',
  'ca-rent-increase',
  'ca-rrsp-tfsa',
  'ca-t2125-home',
  'caffeine-half',
  'calculator',
  'camera-lucida',
  'canasta',
  'carousel-maker',
  'cart-split',
  'cashflow-calendar',
  'ch-cross-border',
  'ch-einkaufszoll',
  'ch-halbtax-plus',
  'ch-hypothek-trag',
  'ch-ipv-praemien',
  'ch-kita-subvention',
  'ch-krankenkasse',
  'ch-kuendigung',
  'ch-lohn-netto',
  'ch-mutterschaft-eo',
  'ch-mwst-check',
  'ch-paket-zoll',
  'ch-pillar-3a',
  'ch-post-paket',
  'ch-quellensteuer',
  'ch-rent-ref',
  'ch-strom-gemeinde',
  'change-tray',
  'chaos-pendulum',
  'charades-headband',
  'chat-blur',
  'cheat',
  'checkers',
  'checkers-brilliant',
  'chess',
  'chess-brilliant',
  'chess-clock',
  'chess-master',
  'chinese-checkers',
  'chinese-poker',
  'chip-tray',
  'chord-flow',
  'chord-guitar',
  'chroma-daily',
  'citation-forge',
  'clapperboard',
  'clear-loupe',
  'clinometer',
  'clock',
  'code-defuse',
  'coffee-brew',
  'coin-flip',
  'collage-grid',
  'color-collapse',
  'color-wild',
  'column-math',
  'compound-lab',
  'connect-four',
  'countdown',
  'counter',
  'crazy-eights',
  'cribbage',
  'cron-craft',
  'cross-beat',
  'csv-join',
  'cycle-private',
  'daifugo',
  'daily-cut',
  'dark-chess',
  'day-clock',
  'de-alg1',
  'de-deutschlandticket',
  'de-elterngeld',
  'de-kleinunternehmer',
  'de-kuendigung',
  'de-mietminderung',
  'de-minijob-midijob',
  'de-nebenkosten-check',
  'de-pfand-porto',
  'de-rundfunk-check',
  'de-sepa-qr',
  'de-steuerklasse',
  'de-zuzahlung',
  'dead-pixel',
  'debt-payoff',
  'decision-wheel',
  'delay-mirror',
  'desk-stand',
  'device-mockup',
  'dice',
  'dice-tray',
  'dictation-box',
  'discount-stack',
  'dk-aktieskat',
  'dk-barsel-plan',
  'dk-bolig-skat',
  'dk-dagpenge',
  'dk-feriepenge',
  'dk-forskerordning',
  'dk-friplads',
  'dk-korselsfradrag',
  'dk-leje-depositum',
  'dk-lon-netto',
  'dk-medicintilskud',
  'dk-moms-freelance',
  'dk-opsigelse',
  'dk-pendler20',
  'dk-postnord-size',
  'doc-cam',
  'dodge-99',
  'doodle-relay',
  'door-note',
  'dot-year',
  'dots-and-boxes',
  'dots-and-boxes-brilliant',
  'dou-dizhu',
  'draughts',
  'draughts-brilliant',
  'draughts-master',
  'drinks',
  'durak',
  'ear-wordle',
  'echo-ring',
  'emboss-label',
  'energy-lab',
  'equal-tape',
  'es-abono-unico',
  'es-alquiler-fianza',
  'es-autonomo-fee',
  'es-baja-medica',
  'es-beckham-law',
  'es-copago-farmacia',
  'es-correos-size',
  'es-finiquito',
  'es-irpf-neto',
  'es-itp-buy',
  'es-iva-trimestre',
  'es-luz-2td',
  'es-maternidad-guarderia',
  'es-paro-check',
  'es-permiso-nacimiento',
  'es-subsidio-sepe',
  'euchre',
  'exif-stripper',
  'face-to-face',
  'fair-sample',
  'fasting-clock',
  'favicon-forge',
  'fib-slide',
  'file-locker',
  'fill-light',
  'film-carousel',
  'film-lut-lab',
  'filter-tag',
  'find-me',
  'finger-roulette',
  'finish-together',
  'fire-planner',
  'five-card-draw',
  'five-card-stud',
  'flash-deck',
  'flip-score',
  'flipbook-anim',
  'flow-chart',
  'focus-clock',
  'fold-clap',
  'fr-auto-entrepreneur',
  'fr-brut-net',
  'fr-cerfa-attestation',
  'fr-cmg-garde',
  'fr-colissimo-size',
  'fr-depot-garantie',
  'fr-frais-km',
  'fr-frais-notaire',
  'fr-navigo',
  'fr-preavis-lettre',
  'fr-quotient-familial',
  'fr-remboursement-sante',
  'fr-rupture-conv',
  'frac-slice',
  'free-board',
  'freecell',
  'freeze-glass',
  'fx-pocket-cheat',
  'gamepad-check',
  'gap-checker',
  'gilt-steed',
  'gin-rummy',
  'go-19x19',
  'go-19x19-brilliant',
  'go-19x19-master',
  'go-9x9',
  'go-9x9-brilliant',
  'go-9x9-master',
  'gomoku',
  'gomoku-brilliant',
  'gomoku-master',
  'graph-calc',
  'grid-snake',
  'gym-log',
  'habit-grid',
  'handsfree-log',
  'hash-verify',
  'hearing-hz',
  'hearts',
  'hex',
  'hex-brilliant',
  'hex-master',
  'high-low-stage',
  'hiit-tabata',
  'hive',
  'hive-brilliant',
  'hk-electric-bill',
  'hk-freelance-tax',
  'hk-gov-rates',
  'hk-hkpost-calc',
  'hk-medical-cap',
  'hk-mortgage-stress',
  'hk-mpf-offset',
  'hk-public-housing',
  'hk-salary-tax',
  'hk-severance-pay',
  'hk-stamp-duty',
  'hk-tenancy-guard',
  'hongkong-mahjong',
  'hot-word',
  'hourglass',
  'iching-coins',
  'ics-builder',
  'id-bphtb-buy',
  'id-bpjs-net',
  'id-forge',
  'id-import-parcel',
  'id-jak-transit',
  'id-jne-vol',
  'id-kitas-183',
  'id-lembur-calc',
  'id-pesangon',
  'id-photo-crop',
  'id-pln-token',
  'id-pph21-ter',
  'id-ppn-calc',
  'id-thr-calc',
  'id-umkm-tax',
  'ie-anpost-size',
  'ie-bik-car',
  'ie-cgt-exit',
  'ie-drug-cap',
  'ie-leap-taxsaver',
  'ie-maternity-benefit',
  'ie-ncs-childcare',
  'ie-paye-usc',
  'ie-pension-relief',
  'ie-redundancy-pay',
  'ie-rtb-rent',
  'ie-smart-energy',
  'ie-stamp-htb',
  'ie-vat-split',
  'ie-vrt-import',
  'img-kb-fit',
  'in-capital-gains',
  'in-ctc-inhand',
  'in-customs-baggage',
  'in-delhi-metro',
  'in-gratuity-epf',
  'in-gst-invoice',
  'in-hra-exempt',
  'in-indiapost-size',
  'in-nps-ppf',
  'in-pmjay-cover',
  'in-rent-agreement',
  'in-stamp-duty',
  'in-tax-regime',
  'incense-timer',
  'ink-calligraphy',
  'ink-stone',
  'it-affitto-notice',
  'it-atm-milano',
  'it-bonus-nido',
  'it-cedolare-secca',
  'it-congedo-parentale',
  'it-forfettario',
  'it-imu-calc',
  'it-luce-fasce',
  'it-naspi-calc',
  'it-poste-size',
  'it-prima-casa',
  'it-ral-netto',
  'it-rientro-cervelli',
  'it-tfr-calc',
  'jp-childcare-benefit',
  'jp-electricity-tier',
  'jp-furusato',
  'jp-income-wall',
  'jp-invoice-calc',
  'jp-med-cap',
  'jp-noshi-guide',
  'jp-post-size',
  'jp-rent-audit',
  'jp-rirekisho',
  'jp-taikyo-check',
  'jp-wareki-lens',
  'json-forge',
  'kana-drill',
  'kanban-board',
  'kr-age-man',
  'kr-annual-leave',
  'kr-brokerage-fee',
  'kr-card-25',
  'kr-delivery-box',
  'kr-gift-tax',
  'kr-idolbom-cost',
  'kr-jeonse-guard',
  'kr-kepco-bill',
  'kr-overseas-duty',
  'kr-parental-leave',
  'kr-salary-net',
  'kr-severance-calc',
  'kr-wolse-convert',
  'labor-receipt',
  'lane-rush',
  'last-sliver',
  'last-train',
  'laundry-care',
  'lcd-beat',
  'lead-sheet',
  'leave-time',
  'ledger-lite',
  'letter-shards',
  'liars-dice',
  'life-dial',
  'lightbox',
  'lights-out',
  'liquid-hourglass',
  'list-match',
  'list-shuffle',
  'lock-check',
  'log-lens',
  'lucky-numbers',
  'lucky-top',
  'mahjong-solitaire',
  'make-ten',
  'mancala',
  'mask-study',
  'mbti-test',
  'mcr-mahjong',
  'md-studio',
  'meme-caption',
  'mental-bullets',
  'mental-math',
  'meter-pair',
  'mic-cam-check',
  'mind-map',
  'minesweeper-pro',
  'mini-sokoban',
  'mono-drop',
  'mood-pixels',
  'mortgage-lab',
  'music-strip',
  'mx-aguinaldo-vac',
  'mx-envio-vol',
  'mx-finiquito',
  'mx-importacion-express',
  'mx-infonavit-pts',
  'mx-isai-buy',
  'mx-isr-neto',
  'mx-iva-retencion',
  'mx-metrobus',
  'mx-ptu-calc',
  'mx-resico-tax',
  'mx-uma-convert',
  'my-dsr-loan',
  'my-ea-ot-leave',
  'my-epf-pcb',
  'my-income-tax',
  'my-lvg-import',
  'my-my50-pass',
  'my-poslaju-size',
  'my-roadtax-calc',
  'my-sst-invoice',
  'my-stamp-rpgt',
  'my-tenancy-stamp',
  'my-tnb-bill',
  'my-zakat-rebate',
  'nature-heuristics',
  'neg-loupe',
  'net-fold',
  'newton-cradle',
  'night-light',
  'nine-mens-morris',
  'ninety-nine',
  'nl-30-ruling',
  'nl-box3-tax',
  'nl-bruto-netto',
  'nl-eigen-risico',
  'nl-energie-dynamisch',
  'nl-huurprijs',
  'nl-hypotheek-max',
  'nl-ns-dal',
  'nl-ouderschapsverlof',
  'nl-postnl-size',
  'nl-toeslagen-check',
  'nl-transitie-pay',
  'nl-zzp-tax',
  'no-ask-skatt',
  'no-barnehage',
  'no-bolig-doc',
  'no-elbil-mva',
  'no-feriepenger',
  'no-foreldrepenger',
  'no-formuesskatt',
  'no-frikort',
  'no-mva-enk',
  'no-oppsigelse',
  'no-posten-size',
  'no-ruter-reis',
  'no-skatt-netto',
  'no-sykepenger',
  'nonogram-picross',
  'note-paper',
  'nz-at-hop-cap',
  'nz-brightline-tax',
  'nz-familyboost',
  'nz-first-home',
  'nz-gst-provisional',
  'nz-healthy-homes',
  'nz-holiday-pay',
  'nz-nzpost-size',
  'nz-parental-pay',
  'nz-paye-kiwi',
  'nz-power-plan',
  'nz-rental-bond',
  'nz-super-pension',
  'nz-working-families',
  'off-duty-slip',
  'offline-answering',
  'oh-hell',
  'oil-drop',
  'old-maid',
  'omaha',
  'one-stroke',
  'one-verse',
  'orbit-golf',
  'origami-fold-guide',
  'othello',
  'othello-brilliant',
  'othello-master',
  'oven-convert',
  'owe-you-one',
  'pack-list',
  'palette-extract',
  'pan-scale',
  'parcel-board',
  'park-pin',
  'pass-forge',
  'pdf-forge',
  'pdf-to-cbz',
  'personal-color',
  'pet-toxic-check',
  'ph-13th-separation',
  'ph-bir-8pct',
  'ph-boc-import',
  'ph-cgt-dst',
  'ph-lrt-mrt-fare',
  'ph-ot-nightdiff',
  'ph-pagibig-loan',
  'ph-philhealth-gap',
  'ph-post-size',
  'ph-rent-control',
  'ph-retirement-ra7641',
  'ph-sss-maternity',
  'ph-train-net',
  'ph-vat-ewt',
  'photo-grid-split',
  'pick-a-stick',
  'pick-red',
  'pill-relay',
  'pin-guide',
  'pinball-line',
  'pipe-panic',
  'pitch-snipe',
  'pixel-peel',
  'pixel-sprite-pad',
  'pl-aktywny-rodzic',
  'pl-bezrobotny',
  'pl-bilet-miejski',
  'pl-ikze-ike',
  'pl-inpost-size',
  'pl-l4-chorobowe',
  'pl-macierzynski',
  'pl-najem-ryczalt',
  'pl-pcc-buy',
  'pl-pit-netto',
  'pl-uop-vs-b2b',
  'pl-vat-split',
  'pl-wypowiedzenie',
  'pl-zus-ulga',
  'plate-calc',
  'plug-voltage',
  'pocket-kalimba',
  'pocket-omr',
  'pocket-radio',
  'pocket-rings',
  'pocket-tape',
  'pod-recorder',
  'polyrhythm-lab',
  'prayer-wheel',
  'print-sheet',
  'prism-letter',
  'probability-lab',
  'pt-arrendamento',
  'pt-ctt-size',
  'pt-imi-calc',
  'pt-imt-buy',
  'pt-irs-netto',
  'pt-iva-calc',
  'pt-licenca-parental',
  'pt-luz-potencia',
  'pt-mais-valias',
  'pt-nhr-ifici',
  'pt-passe-verde',
  'pt-recibos-verdes',
  'pt-rescisao-calc',
  'pt-subsidio-desemprego',
  'pulse-read',
  'pyramid-solitaire',
  'qr-maker',
  'qr-studio',
  'quarto',
  'quick-quote',
  'quiz-buzzer',
  'quoridor',
  'quoridor-brilliant',
  'random-date',
  'random-number',
  'ray-mirror',
  'real-hourly',
  'rebalance-calc',
  'recipe-scale',
  'recipe-scaler',
  'recorder-board',
  'redaction-pen',
  'reframe-ask',
  'regex-lab',
  'remote-guide',
  'rent-power',
  'resume-craft',
  'riichi-mahjong',
  'ring-cut',
  'rock-paper-scissors',
  'room-floorplan',
  'rummy-500',
  'sa-ejar-rent',
  'sa-electricity',
  'sa-eosb-calc',
  'sa-gosi-salary',
  'sa-hijri-date',
  'sa-import-duty',
  'sa-iqama-fees',
  'sa-maternity-sick',
  'sa-medical-copay',
  'sa-nitaqat-calc',
  'sa-ot-leave',
  'sa-rett-vat',
  'sa-riyadh-pass',
  'sa-spl-size',
  'sa-zakat-cit',
  'safe-lock-check',
  'salary-offer',
  'same-frame',
  'sand-frame',
  'sand-glass',
  'sand-sort',
  'schulte-chain',
  'scratch-paper',
  'screen-check',
  'screen-ruler',
  'screw-mat',
  'scrolling-text',
  'se-bolan-amortering',
  'se-foraldrapenning',
  'se-isk-skatt',
  'se-kvartspris',
  'se-lakemedel',
  'se-lone-netto',
  'se-maxtaxa',
  'se-moms-calc',
  'se-pantbrev-lagfart',
  'se-postnord-size',
  'se-rot-rut',
  'se-semester-pay',
  'se-sl-kort',
  'se-tandvard',
  'se-uppsagning',
  'se-vab-sjuklon',
  'seat-draw',
  'secret-ballot',
  'secret-match',
  'secret-scale',
  'serendipity-log',
  'sevens',
  'sg-absd-stamp',
  'sg-bto-grant',
  'sg-cdc-gst',
  'sg-coe-parf',
  'sg-compass-check',
  'sg-cpf-split',
  'sg-income-tax',
  'sg-medishield-gap',
  'sg-mom-notice',
  'sg-shared-parental',
  'sg-singpost-size',
  'sg-tenancy-stamp',
  'shaft-99',
  'shelf-pick',
  'shogi',
  'shogi-brilliant',
  'shogi-master',
  'shortcuts',
  'sichuan-mahjong',
  'sight-read',
  'sign-local',
  'simple-calculator',
  'simple-stopwatch',
  'skat',
  'sketch-whiteboard',
  'skincare-routine',
  'sky-swatch',
  'sleep-cycle',
  'slide-wood',
  'snap-polish',
  'snap-urgency',
  'solitaire',
  'solitaire-klondike',
  'sos-card',
  'sound-meter',
  'sound-nest',
  'spades',
  'spider-solitaire',
  'split-clash',
  'spot-report',
  'sql-sandbox',
  'srt-studio',
  'stage-buzzer',
  'stage-cue',
  'stage-draw',
  'stand-up-crowd',
  'step-beat',
  'still-here',
  'stitch-long',
  'stopwatch',
  'stratego',
  'stretch-flow',
  'sub-radar',
  'sudoku-zen',
  'sun-compass',
  'svg-trace',
  'svg-trace-vector',
  'swatch-fan',
  'swinging-sticks',
  'sync-check',
  'table-mines',
  'table-to-csv',
  'taiwan-mahjong',
  'talisman-maker',
  'tarot-spread',
  'tax-radar',
  'tdee-macro',
  'team-maker',
  'teen-patti',
  'teleprompter',
  'tempo',
  'ten-and-half',
  'texas-holdem',
  'text-cleaner',
  'text-diff',
  'th-bts-mrt-pass',
  'th-buddhist-year',
  'th-import-duty',
  'th-income-tax',
  'th-land-transfer',
  'th-maternity-child',
  'th-ot-calc',
  'th-post-calc',
  'th-power-ft',
  'th-rental-law',
  'th-severance-pay',
  'th-sso-salary',
  'th-vat-wht',
  'th-visa-90day',
  'thumbnail-composer',
  'tilt-charades',
  'time-dial',
  'time-tracker',
  'timer',
  'times-grid',
  'tone-wheel',
  'totp-lab',
  'tractor',
  'trial-countdown',
  'trip-tax',
  'tripeaks-solitaire',
  'tuner',
  'turn-timer',
  'tw-car-tax',
  'tw-childcare-subsidy',
  'tw-crossborder-duty',
  'tw-house-closing',
  'tw-income-tax',
  'tw-labor-audit',
  'tw-legal-letter',
  'tw-nhi-family',
  'tw-post-calc',
  'tw-red-envelope',
  'tw-roc-date',
  'tw-traffic-settle',
  'twenty-four',
  'twin-drop',
  'typing-studio',
  'typing-test-en',
  'typing-test-zh',
  'uk-100k-trap',
  'uk-child-benefit-charge',
  'uk-deposit-check',
  'uk-energy-cap',
  'uk-flight-uk261',
  'uk-ir35-rate',
  'uk-isa-split',
  'uk-maternity-pay',
  'uk-royalmail-size',
  'uk-sdlt-calc',
  'uk-section21-notice',
  'uk-ssp',
  'uk-state-pension-ni',
  'uk-student-loan',
  'uk-taxfree-childcare',
  'ultimate-ttt',
  'undercover-pass',
  'unit-price-pk',
  'us-1099-tax',
  'us-183-test',
  'us-aca-cliff',
  'us-ca-paid-leave',
  'us-ca-power-tou',
  'us-ca-unemployment',
  'us-deposit-law',
  'us-medbill-shield',
  'us-mileage-log',
  'us-ot-audit',
  'us-plan-showdown',
  'us-ship-box',
  'us-ss-breakeven',
  'us-w2-vs-1099',
  'vector-swarm',
  'vn-bhxh-lump',
  'vn-bhyt-cap',
  'vn-evn-bill',
  'vn-gross-net',
  'vn-import-parcel',
  'vn-maternity-bhxh',
  'vn-metro-pass',
  'vn-ot-calc',
  'vn-pit-refund',
  'vn-post-size',
  'vn-property-fee',
  'vn-severance-pay',
  'vn-tet-bonus',
  'vn-trc-183day',
  'vn-vat-invoice',
  'volvelle',
  'voxel-view',
  'warm-cup',
  'wash-label',
  'water-sort-zen',
  'watermark-shield',
  'weight-trend',
  'wind-chime',
  'word-guess-daily',
  'world-meet',
  'world-words',
  'xiangqi',
  'xiangqi-brilliant',
  'xiangqi-master',
  'zh-convert'
]);;

export function writeEnglishGuide(app, apps, enDir) {
  const file = path.join(enDir, 'index.html');
  if (editorialGuides.has(app.slug)) {
    const page = readFileSync(file, 'utf8');
    if (!page.includes('<meta name="editorial-guide" content="' + app.slug + '">')) {
      throw new Error('Missing English editorial guide: ' + app.slug);
    }
    return;
  }
  writeFileSync(file, buildAppPage(app, 'en', apps), 'utf8');
}

export function writeTraditionalGuide(app, apps, zhDir) {
  const file = path.join(zhDir, 'index.html');
  if (editorialGuides.has(app.slug)) {
    const page = readFileSync(file, 'utf8');
    if (!page.includes('<meta name="editorial-guide" content="' + app.slug + '">')) {
      throw new Error('Missing editorial guide: ' + app.slug);
    }
    return;
  }
  writeFileSync(file, buildAppPage(app, 'zh-TW', apps), 'utf8');
}

function writeRetroPages(aboutDir, apps, groups) {
  for (const lang of ['en', 'zh-TW']) {
    const dir = path.join(aboutDir, lang === 'en' ? '' : 'zh-tw', 'retro-games');
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, 'index.html'), buildRetroPage(lang, apps, groups), 'utf8');
  }
}

// Update collection pages without regenerating editorial guides.
export function refreshRetroCollection() {
  const { apps, directoryGroups } = loadDirectoryData();
  const aboutDir = path.join(ROOT, 'about');
  writeRetroPages(aboutDir, apps, directoryGroups);
  for (const lang of ['en', 'zh-TW']) {
    const dir = path.join(aboutDir, lang === 'en' ? '' : 'zh-tw');
    writeFileSync(path.join(dir, 'index.html'), buildHubPage(lang, apps, directoryGroups), 'utf8');
  }
  writeFileSync(path.join(ROOT, 'sitemap.xml'), buildSitemapXml(apps), 'utf8');
}

export function buildShowcase() {
  const { apps, directoryGroups } = loadDirectoryData();
  const aboutDir = path.join(ROOT, 'about');
  const cardsDir = path.join(aboutDir, 'cards');
  mkdirSync(cardsDir, { recursive: true });
  mkdirSync(path.join(aboutDir, 'zh-tw'), { recursive: true });

  writeRetroPages(aboutDir, apps, directoryGroups);
  writeFileSync(path.join(aboutDir, 'style.css'), buildStyleCss(), 'utf8');
  writeFileSync(path.join(aboutDir, 'index.html'), buildHubPage('en', apps, directoryGroups), 'utf8');
  writeFileSync(path.join(aboutDir, 'zh-tw', 'index.html'), buildHubPage('zh-TW', apps, directoryGroups), 'utf8');
  mkdirSync(path.join(aboutDir, 'board-games'), { recursive: true });
  mkdirSync(path.join(aboutDir, 'zh-tw', 'board-games'), { recursive: true });
  writeFileSync(path.join(aboutDir, 'board-games', 'index.html'), buildBoardHallPage('en', apps), 'utf8');
  writeFileSync(path.join(aboutDir, 'zh-tw', 'board-games', 'index.html'), buildBoardHallPage('zh-TW', apps), 'utf8');
  mkdirSync(path.join(aboutDir, 'pdf-tools'), { recursive: true });
  mkdirSync(path.join(aboutDir, 'zh-tw', 'pdf-tools'), { recursive: true });
  writeFileSync(path.join(aboutDir, 'pdf-tools', 'index.html'), buildPdfSuitePage('en', apps), 'utf8');
  writeFileSync(path.join(aboutDir, 'zh-tw', 'pdf-tools', 'index.html'), buildPdfSuitePage('zh-TW', apps), 'utf8');

  for (const app of apps) {
    writeFileSync(path.join(cardsDir, `${app.slug}.svg`), buildCardSvg(app), 'utf8');
    const enDir = path.join(aboutDir, app.slug);
    const zhDir = path.join(aboutDir, 'zh-tw', app.slug);
    mkdirSync(enDir, { recursive: true });
    mkdirSync(zhDir, { recursive: true });
    writeEnglishGuide(app, apps, enDir);
    writeTraditionalGuide(app, apps, zhDir);
  }

  writeFileSync(path.join(ROOT, 'sitemap.xml'), buildSitemapXml(apps), 'utf8');
  console.log(`Built showcase: ${apps.length} apps (${apps.length * 2 + 8 + regionalPaths(apps).length} pages + ${apps.length} SVG cards) + sitemap.xml`);
  return apps.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildShowcase();
}
