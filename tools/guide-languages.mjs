// The directory and the static guides also work without a runtime fetch.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const file = name => fileURLToPath(new URL('../' + name, import.meta.url));
const read = name => readFileSync(file(name), 'utf8');
export const editions = JSON.parse(read('tools/guide-languages.json'));
export const regions = JSON.parse(read('tools/guide-regions.json'));
export const pathFor = (slug, lang) => lang.toLowerCase() + '/' + slug + '/';

export function regionalPaths(apps, update = false) {
  const products = new Map(apps.map(app => [app.slug, app.region]));
  const paths = [];
  for (const [slug, languages] of Object.entries(editions)) {
    if (!products.has(slug)) throw Error('Unknown guide ' + slug);
    if (new Set(languages).size !== languages.length) throw Error('Duplicate edition ' + slug);
    for (const lang of languages) {
      if (!/^[a-z]{2,3}(-[A-Z]{2})?$/.test(lang) || ['en', 'zh-TW'].includes(lang)) throw Error('Invalid edition ' + lang);
      const path = pathFor(slug, lang);
      const html = read('about/' + path + 'index.html');
      if (!html.includes('name="editorial-guide" content="' + slug + '"') ||
          !html.includes('rel="canonical" href="https://peterkuo.github.io/webApps/about/' + path + '"') ||
          !new RegExp('<html lang="' + lang + '(?:-[A-Z]{2})?"').test(html)) throw Error('Check edition ' + path);
      paths.push(path);
    }
  }
  for (const [slug, region] of products) {
    if (!region) continue;
    if (!Object.hasOwn(regions, region)) throw Error('Define guide languages for ' + region);
    for (const lang of regions[region]) {
      if (!editions[slug]?.includes(lang)) throw Error('Required regional guide missing: ' + slug + ' ' + lang);
    }
  }
  const routes = 'const guideEditions = ' + JSON.stringify(editions) + ';';
  for (const name of ['site.js', 'about/route.js']) {
    const old = read(name);
    if (old.includes(routes)) continue;
    if (!update || !/^const guideEditions = .*;$/m.test(old)) throw Error('Stale language routes in ' + name);
    writeFileSync(file(name), old.replace(/^const guideEditions = .*;$/m, routes));
  }
  return paths;
}
