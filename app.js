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
for (const link of document.links) selectableLink(link);

const view = directoryView(document.querySelector('nav'),'webApps.view.','category');
view.setItems(entries.map((entry,i) => {
  const row = document.createElement('div');
  row.className = 'listing';
  const star = document.createElement('button');
  star.className = 'star';
  star.type = 'button';
  const date = entry.querySelector('time');
  const name = () => entry.querySelector('strong').textContent;
  const id = new URL(entry.href).pathname.split('/')[1];
  // Keep names in the document for the initial translation, before grouping.
  entry.before(row);
  row.append(star,entry);
  return {row,star,id,date,name,entry,i,created:Date.parse(date.dataset.created),modified:Date.parse(date.dateTime)};
}), (item,group) => {
  const text = [item.name(),messages.en['app'+item.i],item.entry.href,group,item.entry.querySelector('code').textContent];
  return text.join(' ').toLowerCase().includes(query.value.trim().toLowerCase());
});

function filter() {
  const total = view.filter();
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
  updateInstallName(code);
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  query.placeholder = t.search;
  query.setAttribute('aria-label',t.search);
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language','help','close']) el(id).setAttribute('aria-label',t[id]);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  for (const entry of entries) {
    const link = new URL(entry.href);
    link.searchParams.set('lang',code);
    entry.setAttribute('href',link.href);
  }
  view.translate(code,t);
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
