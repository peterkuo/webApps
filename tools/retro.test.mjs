import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createRequire } from 'node:module';

const read = f => readFileSync(f, 'utf8');
const { messages } = createRequire(import.meta.url)('../locales.js');
const { directoryGroups, browseGroups, directoryCategory } = runInNewContext(
  read('directory-view.js') + '\n({directoryGroups, browseGroups, directoryCategory})'
);
const ids = Array.from(directoryGroups.retroGames);
const source = read('app.js');
function config(key) {
  const start = source.indexOf('const ' + key + ' = {');
  assert.ok(start >= 0);
  return runInNewContext(source.slice(start, source.indexOf('\n};', start) + 3) + '\n' + key);
}

test('retro games have one primary group and matching tag, browse and offline entries', () => {
  assert.ok(ids.length > 0);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(Array.from(browseGroups.retroGames).sort(), [...ids].sort());
  assert.deepEqual(Array.from(config('TAG_SETS').retroGames).sort(), [...ids].sort());
  const online = read('index.html'), offline = read('offline.html');
  for (const slug of ids) {
    assert.equal(directoryCategory(slug), 'retroGames');
    for (const groups of [directoryGroups, browseGroups]) {
      assert.equal(Object.values(groups).flat().filter(id => id === slug).length, 1, slug);
    }
    const url = 'href="https://peterkuo.github.io/' + slug + '/"';
    for (const html of [online, offline]) assert.equal(html.split(url).length, 2, slug);
  }
});

test('all 18 languages use the same retro label in the directory and the tag menu', () => {
  const names = config('TAG_NAMES');
  assert.equal(Object.keys(messages).length, 18);
  assert.equal(names.en.retroGames, 'Retro Mini-Games');
  assert.equal(names['zh-TW'].retroGames, '懷舊小遊戲');
  for (const [code, labels] of Object.entries(messages)) {
    assert.ok(labels.retroGames?.trim(), code);
    assert.equal(names[code].retroGames, labels.retroGames, code);
    assert.equal(JSON.parse(read('i18n/' + code + '.json')).retroGames, labels.retroGames);
  }
});

for (const lang of ['zh-TW', 'en']) {
  test(lang + ' retro collection links every listed game and only counts its own series', () => {
    const parent = lang === 'en' ? 'about/' : 'about/zh-tw/';
    const canonical = 'https://peterkuo.github.io/webApps/' + parent + 'retro-games/';
    const page = read(parent + 'retro-games/index.html');
    assert.ok(read(parent + 'index.html').includes('href="./retro-games/"'));
    assert.ok(page.includes('rel="canonical" href="' + canonical + '"'));
    assert.equal(read('sitemap.xml').split('<loc>' + canonical + '</loc>').length, 2);
    for (const alt of ['en','zh-TW','x-default']) assert.ok(page.includes('hreflang="' + alt + '"'));
    const games = [...page.matchAll(/data-game="([\w-]+)"/g)].map(m => m[1]);
    assert.deepEqual([...games].sort(), [...ids].sort());
    const data = JSON.parse(page.match(/application\/ld\+json">([^<]+)</)[1]);
    assert.equal(data.mainEntity.numberOfItems, games.length);
    assert.deepEqual(data.mainEntity.itemListElement.map(v => v.url), games.map(id => new URL('../' + id + '/', canonical).href));
    assert.equal(page.split('class="prompt"').length - 1, games.length);
    for (const slug of games) {
      assert.ok(page.includes('href="https://peterkuo.github.io/' + slug + '/?lang=' + lang + '"'), slug);
      assert.ok(page.includes('href="../' + slug + '/"'), slug);
      assert.ok(read(parent + slug + '/index.html').length > 0);
    }
    for (const slug of ['minesweeper-pro','dodge-99','block-zen']) {
      assert.ok(!games.includes(slug));
      assert.ok(page.includes('href="../' + slug + '/"'));
    }
  });
}
