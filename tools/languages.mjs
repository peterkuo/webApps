import {createRequire} from 'node:module';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
const {messages, matchLanguage, detectLanguage} = createRequire(import.meta.url)('../locales.js');

// Inlined before the body, including in the self-contained download.
function startDirectory(messages) {
  // MATCHERS
  const root = document.documentElement;
  let saved = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { saved ||= matchLanguage(localStorage.getItem('webApps.language')); } catch {}
  const code = saved || detectLanguage(navigator.languages, navigator.language);
  const names = messages[code];
  const defaultTitle = document.title;
  root.lang = code;
  root.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = names.title;
  function fallback() {
    if (!root.hasAttribute('data-starting')) return;
    root.lang = 'en';
    root.dir = 'ltr';
    document.title = defaultTitle;
    root.classList.add('startup-failed');
    reveal();
  }
  function reveal() {
    root.removeAttribute('data-starting');
    clearTimeout(timer);
  }
  const timer = setTimeout(fallback, 10000);
  root.setAttribute('data-starting', names.heroTagline);
  const start = {saved, code, reveal, fallback, match:matchLanguage, detect:detectLanguage};
  // ONLINE
  return start;
}

function loadLanguage(start, messages, code) {
  start.labels = messages;
  start.load = async lang => {
    if (messages[lang].search) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6500);
    try {
      const response = await fetch('./i18n/' + lang + '.json', {signal:controller.signal});
      if (!response.ok) throw Error('Language unavailable');
      const labels = await response.json();
      if (labels.name !== messages[lang].name || !labels.search) throw Error('Invalid language');
      messages[lang] = labels;
    } finally { clearTimeout(timeout); }
  };
  start.ready = start.load(code).then(() => true, () => false);
}

export function languageFiles(online = true) {
  const titles = JSON.parse(readFileSync('tools/directory-names.json','utf8'));
  const labels = {}, files = {};
  for (const [code, text] of Object.entries(messages)) {
    const {name, heroTagline} = text;
    labels[code] = {name, heroTagline, title:titles[code]};
    files['i18n/' + code + '.json'] = JSON.stringify(text) + '\n';
  }
  const starter = startDirectory.toString().replace('  // ONLINE', online
    ? '(' + loadLanguage.toString() + ')(start, messages, code);' : '');
  const source = starter.replace('// MATCHERS', matchLanguage + '\n' + detectLanguage);
  const data = JSON.stringify(labels).replaceAll('<','\\u003c');
  const head = '<style>html:not(.startup-failed) #startupError{display:none}html[data-starting] body{margin:0;background:#f3f6f3;visibility:hidden}html[data-starting]::before{content:attr(data-starting);display:block;padding:2rem 5vw;color:#173b30;font:600 1.35rem/1.5 system-ui}</style>\n' +
    '<script>const directoryStart = (' + source + ')(' + data + ');</script>';
  return {files,head};
}

export function buildLanguages() {
  const {files,head} = languageFiles();
  mkdirSync('i18n',{recursive:true});
  for (const [path, text] of Object.entries(files)) writeFileSync(path,text);
  const page = readFileSync('index.html','utf8');
  writeFileSync('index.html',page.replace(/<!-- startup -->[\s\S]*?<!-- \/startup -->/, () =>
    '<!-- startup -->\n' + head + '\n<!-- /startup -->'));
}
