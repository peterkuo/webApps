'use strict';

const el = id => document.getElementById(id);
const storageKey = 'webApps.language';
const language = el('language');
const dialog = document.querySelector('dialog');
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name,code));

const query = el('query');
const entries = [...document.querySelectorAll('.entry')];

function filter() {
  const needle = query.value.toLowerCase().trim();
  let total = 0;
  entries.forEach((entry,i) => {
    const value = entry.textContent+' '+messages.en['app'+i]+' '+entry.href;
    entry.hidden = !value.toLowerCase().includes(needle);
    if (!entry.hidden) total++;
  });
  el('total').textContent = total;
  el('empty').hidden = !!total;
  el('reset').hidden = !query.value;
}
query.oninput = filter;
el('reset').onclick = () => { query.value=''; filter(); query.focus(); };
window.addEventListener('pageshow',filter);

function translate() {
  const code = choice || detectLanguage(navigator.languages, navigator.language);
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = 'webApps · '+t.directory;
  query.placeholder = t.search;
  query.setAttribute('aria-label',t.search);
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language','help','close']) el(id).setAttribute('aria-label',t[id]);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  filter();
}
language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null,'',url);
  }
  translate();
};
window.addEventListener('languagechange',()=>{ if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();
translate();
