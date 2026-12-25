import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
const { messages, detectLanguage } = createRequire(import.meta.url)('../feedback/locales.js');

test('feedback page covers all 18 languages with complete keys and fallback rules', () => {
  assert.equal(Object.keys(messages).length, 18);
  const html = read('feedback/index.html');
  for (const [lang, dict] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const key of Object.keys(messages.en)) {
      assert.ok(dict[key]?.trim(), `${lang}.${key}`);
    }
    for (const [, key] of html.matchAll(/data-text="([^"]+)"/g)) {
      assert.ok(dict[key]?.trim(), `${lang} missing data-text ${key}`);
    }
    for (const [, key] of html.matchAll(/data-aria-text="([^"]+)"/g)) {
      assert.ok(dict[key]?.trim(), `${lang} missing data-aria-text ${key}`);
    }
  }
  assert.equal(detectLanguage(['pl-PL', 'pt-BR']), 'en');
  assert.equal(detectLanguage(['zh-Hant-CN']), 'zh-TW');
  assert.equal(detectLanguage(['zh-Hans-HK']), 'zh-CN');
});

test('feedback page stays zero-CDN, zero-emoji, zero-secret, with honeypot and 3 minimal fields', () => {
  const html = read('feedback/index.html');
  const css = read('feedback/style.css');
  const js = read('feedback/app.js');
  const config = read('feedback/config.js');
  for (const file of ['feedback/index.html', 'feedback/style.css', 'feedback/app.js', 'feedback/locales.js', 'feedback/apps.js', 'feedback/config.js']) {
    assert.ok(existsSync(file), `missing ${file}`);
  }
  assert.doesNotMatch(html, /https?:\/\/(?!.*og:)/i);
  assert.doesNotMatch(css, /@import\b|https?:\/\//i);
  assert.doesNotMatch(js, /\binnerHTML\b|\bouterHTML\b|document\.write/i);
  assert.doesNotMatch(config, /github_pat_|ghp_|Bearer\s+/i);
  assert.match(html, /id="website"[^>]*autocomplete="off"/);
  assert.match(html, /class="hp-field"[^>]*aria-hidden="true"/);
  assert.match(html, /name="type"[^>]*value="bug"/);
  assert.match(html, /name="type"[^>]*value="suggestion"/);
  assert.match(html, /name="type"[^>]*value="wish"/);
  assert.match(html, /id="app"/);
  assert.match(html, /id="message"/);
  assert.match(html, /id="details"/);
  assert.doesNotMatch(html, /[\u{1F300}-\u{1FAFF}]/u, 'feedback UI must use line SVGs instead of emoji');
  assert.doesNotMatch(html, /goatcounter|google-site-verification/i);
});

test('feedback apps.js parses cleanly with unique valid slugs', () => {
  const ctx = { window: {} };
  runInNewContext(read('feedback/apps.js'), ctx);
  const apps = ctx.window.FEEDBACK_APPS;
  assert.ok(Array.isArray(apps) && apps.length >= 1);
  const seen = new Set();
  for (const item of apps) {
    assert.match(item.slug, /^[a-z0-9][a-z0-9-]{0,63}$/);
    assert.ok(!seen.has(item.slug), `duplicate slug: ${item.slug}`);
    seen.add(item.slug);
    assert.ok(item.en?.trim());
    assert.ok(item['zh-TW']?.trim());
  }
});

test('feedback config.js defines window.FEEDBACK_CONFIG.endpoint cleanly', () => {
  const ctx = { window: {} };
  runInNewContext(read('feedback/config.js'), ctx);
  assert.equal(typeof ctx.window.FEEDBACK_CONFIG?.endpoint, 'string');
});
