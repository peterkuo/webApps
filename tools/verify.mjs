import { editions, regionalPaths } from './guide-languages.mjs';
import './history.test.mjs';
import './publish.test.mjs';
import './feedback.test.mjs';
import { homeFiles } from './home.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { offlineHTML } from './offline.mjs';

test('a history script miss fills only the requesting cache and never stores an error page', async () => {
  const scope='https://example.test/webApps/', events={}, writes=[], requests=[];
  const self={registration:{scope},addEventListener:(type,handler)=>{events[type]=handler}};
  let type='text/html';
  const caches={match:async()=>undefined,open:async name=>({
    match:async()=>undefined,
    put:async(path,response)=>writes.push([name,path,await response.text()])
  })};
  runInNewContext(read('sw.js'), {self,caches,URL,Response,fetch:async url=>{
    requests.push(url);
    return new Response('script',{headers:{'Content-Type':type}});
  }});
  async function requestMenu() {
    let work;
    const request=new Request(scope+'versions.js');
    events.fetch({request,respondWith:p=>{work=p}});
    assert.equal(await (await work).text(),'script');
  }
  await requestMenu();
  assert.deepEqual(writes,[]);
  type='application/javascript; charset=utf-8';
  await requestMenu();
  assert.deepEqual(writes,[
    ['webapp:'+scope+':directory','./versions.js','script']
  ]);
  assert.deepEqual(requests,Array(2).fill('./versions.js'));
});

const { messages, detectLanguage } = createRequire(import.meta.url)('../locales.js');
const read = file => readFileSync(file,'utf8').replaceAll('\r\n','\n');

test('18 languages, complete labels and primary language fallback', () => {
  assert.equal(Object.keys(messages).length,18);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]),lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(),lang+' '+field);
    for (const [,field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field],field);
  }
  assert.equal(detectLanguage(['pl-PL','pt-BR']),'en');
  assert.equal(detectLanguage(['zh-Hant-CN']),'zh-TW');
  assert.equal(detectLanguage(['zh-Hans-HK']),'zh-CN');
  assert.equal(detectLanguage([], 'fr-CA'),'fr');
});

test('one portable file with same version and full license', () => {
  const html = read('offline.html');
  assert.equal(html,offlineHTML(),'Rebuild with node tools/offline.mjs');
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  assert.ok(html.includes(read('version.js').trim()));
  assert.doesNotMatch(html.replace(/<a class="entry [a-z]+"(?:\s+data-region="[A-Z]{2}")?\s+href="https:\/\/peterkuo\.github\.io\/[\w-]+\/"(?:\s+data-region="[A-Z]{2}")?>/g,''), /(?:href|src)\s*=|goatcounter|google-site-verification/i);
  assert.doesNotMatch(read('style.css'),/@import\b|url\(/i);
  assert.match(read('index.html'), /href="\.\/offline.html" download=/);
});

test('1015 public destinations are unique and equally accessible offline', () => {
  const paths = file => [...read(file).matchAll(/<a class="entry [a-z]+"(?:\s+data-region="[A-Z]{2}")?\s+href="([^"]+)"(?:\s+data-region="[A-Z]{2}")?>/g)].map(m=>m[1]);
  const links=paths('index.html');
  assert.equal(links.length,1015);
  assert.equal(new Set(links).size,1015);
  for (const link of links) assert.ok(read('README.md').includes('('+link+')'), link);
  for (const url of links) assert.match(url,/^https:\/\/peterkuo\.github\.io\/[\w-]+\/$/);
  assert.deepEqual(paths('offline.html'),links);
  for (const file of ['index.html','offline.html','app.js','site.js']) {
    assert.doesNotMatch(read(file),/localhost|127\.0\.0\.1|192\.168\.|catalog\.local|catalog\.json/i);
  }
  assert.equal([...read('sitemap.xml').matchAll(/<loc>/g)].length, 19 + 8 + links.length * 2 + Object.values(editions).flat().length);
  assert.ok(existsSync('about/index.html') && existsSync('about/zh-tw/index.html'));
  assert.ok(existsSync('about/board-games/index.html') && existsSync('about/zh-tw/board-games/index.html'));
  assert.ok(existsSync('about/pdf-tools/index.html') && existsSync('about/zh-tw/pdf-tools/index.html'));
  for (const url of links) {
    const slug = new URL(url).pathname.split('/')[1];
    assert.ok(existsSync(`about/${slug}/index.html`), `missing en guide: ${slug}`);
    assert.ok(existsSync(`about/zh-tw/${slug}/index.html`), `missing zh-TW guide: ${slug}`);
  }
});
test('each current public path belongs to exactly one named category', () => {
  const {directoryGroups, directoryCategory} = runInNewContext(
    read('directory-view.js')+'\n({directoryGroups,directoryCategory})');
  const paths = [...read('index.html').matchAll(/<a class="entry [a-z]+"(?:\s+data-region="[A-Z]{2}")?\s+href="([^"]+)"(?:\s+data-region="[A-Z]{2}")?>/g)]
    .map(([,url])=>new URL(url).pathname.split('/')[1]);
  const grouped = Object.values(directoryGroups).flat();
  assert.deepEqual(grouped.sort(),paths.sort(),'Update categories when adding or renaming a site');
  for (const id of paths) {
    const key = directoryCategory(id);
    assert.notEqual(key,'other',id);
    for (const t of Object.values(messages)) assert.ok(t[key]?.trim(),key);
  }
  assert.equal(directoryCategory('unknown-future-site'),'other');
});

test('directory and app names use localized labels without project prefixes', () => {
  const html = read('index.html');
  assert.doesNotMatch(html.match(/<header>[\s\S]*?<\/header>/)[0],/webApps/i);
  assert.ok(html.includes('<title>'+messages.en.directory+'</title>'));
  const labels = [...html.matchAll(/<strong data-text="(app\d+)">([^<]+)<\/strong>/g)];
  assert.equal(labels.length,html.match(/<a class="entry /g).length);
  labels.forEach(([,key,initial],i)=>{
    assert.equal(key,'app'+i);
    assert.equal(initial,messages.en[key]);
    for (const [lang,t] of Object.entries(messages)) {
      assert.ok(t[key]?.trim(),lang+' '+key);
      assert.doesNotMatch(t[key].trim(),/^web/i,lang+' '+key);
    }
  });
});

test('tap text once even if Safari reports a mouse or no pointer type; skip other gestures',()=>{
  const handlers={};
  let opened=0;
  const box={addEventListener:(key,callback)=>handlers[key]=callback};
  runInNewContext(read('directory-view.js')+ '\nguardLinkGesture(box)',{box});
  function activate(props={}) {
    const event={detail:1,preventDefault(){this.defaultPrevented=true;},...props};
    handlers.click(event);
    if (!event.defaultPrevented) opened++;
  }
  const down={pointerType:'touch',pointerId:7,clientX:15,clientY:40,timeStamp:100,button:0};
  const up={...down,type:'pointerup',timeStamp:210};
  for (const pointerType of ['touch','mouse',undefined]) {
    handlers.pointerdown(down);
    handlers.pointerup(up);
    activate({pointerType});
  }
  assert.equal(opened,3);
  for (const type of ['contextmenu','pointercancel','dragstart','pointermove']) {
    handlers.pointerdown(down);
    handlers[type]({...down,clientX:36});
    handlers.pointerup(up);
    activate();
  }
  handlers.pointerdown(down);
  handlers.pointerup({...up,timeStamp:800});
  activate();
  handlers.pointerdown(down);
  handlers.pointerup(up);
  activate({defaultPrevented:true});
  assert.equal(opened,3);
  for (const mods of [{ctrlKey:true},{metaKey:true},{shiftKey:true}]) {
    handlers.pointerdown({...down,...mods,pointerType:'mouse'});
    handlers.pointerup(up);
    activate(mods);
  }
  handlers.contextmenu();
  activate({detail:0});
  assert.equal(opened,7);
  assert.equal(handlers.auxclick,undefined);
});

test('text, icon and version keep a single native destination independent of the buttons',()=>{
  const app=read('app.js');
  assert.ok(app.includes("document.querySelectorAll('a.entry')"));
  assert.ok(app.includes('row.append(star,entry,copyButton(entry))'));
  assert.doesNotMatch(app,/link\.replaceWith|arrowLink|iconLink/);
  for(const [row] of read('index.html').matchAll(/<a class="entry [\s\S]*?<\/a>/g)){
    for(const part of ['class="tile"','<strong','<small','<code','class="arrow"']) assert.ok(row.includes(part),part);
    assert.doesNotMatch(row,/<button/);
  }
});

test('only note-paper, focus-clock and same-frame opt into browser updates, preserving the chosen language',()=>{
  const context={URL};
  runInNewContext(read('directory-view.js'),context);
  const entries=[...read('index.html').matchAll(/<a class="entry [a-z]+"(?:\s+data-region="[A-Z]{2}")?\s+href="([^"]+)"(?:\s+data-region="[A-Z]{2}")?>/g)];
  const optedIn=['https://peterkuo.github.io/note-paper/','https://peterkuo.github.io/focus-clock/','https://peterkuo.github.io/same-frame/'];
  assert.equal(context.directoryCategory('focus-clock'),'timeTools');
  for(const base of optedIn) assert.equal(entries.filter(([,url])=>url===base).length,1);
  for(const [,url] of entries){
    const first=context.directoryURL(url,'en');
    const next=context.directoryURL(first,'zh-TW');
    assert.equal(next,url+'?lang=zh-TW'+(optedIn.includes(url)?'&from=webApps&__launch=browser':''));
  }
});

test('mouse drags from the gutter or icon select from the name and never open the link',()=>{
  const handlers={}, events={}, text={}, end={};
  const box={addEventListener:(type,fn)=>handlers[type]=fn};
  const last={lastChild:{length:4},getBoundingClientRect:()=>({left:200,right:235,top:0,bottom:20})};
  const first={firstChild:text,getBoundingClientRect:()=>({left:55,right:180})};
  let selected,prevented=false;
  const window={addEventListener:(type,fn)=>events[type]=fn,removeEventListener:type=>delete events[type],
    getSelection:()=>({setBaseAndExtent:(...args)=>selected=args})};
  runInNewContext(read('directory-view.js')+'\nselectFromEdges(box,first,last)',{
    box,first,last,window,getComputedStyle:()=>({direction:'ltr'}),
    document:{caretPositionFromPoint:x=>x===90?{offsetNode:text,offset:2}:{offsetNode:end,offset:7}}
  });
  const mouse={target:{closest:()=>null},pointerType:'mouse',button:0,buttons:1,clientY:10};
  for(const clientX of [20,50]){
    prevented=false;
    handlers.pointerdown({...mouse,clientX});
    events.pointermove({...mouse,clientX:220});
    events.pointerup();
    assert.deepEqual(selected,[text,0,end,7]);
    handlers.click({detail:1,preventDefault:()=>prevented=true});
    assert.ok(prevented);
    assert.deepEqual(Object.keys(events),[]);
  }
  handlers.pointerdown({...mouse,clientX:245});
  events.pointermove({...mouse,clientX:60});
  events.pointerup();
  assert.deepEqual(selected,[last.lastChild,4,end,7]);
  handlers.pointerdown({...mouse,clientX:90,target:{closest:()=>({contains:node=>node===text})}});
  events.pointermove({...mouse,clientX:155});
  events.pointerup();
  assert.deepEqual(selected,[text,2,end,7]);
  handlers.pointerdown({...mouse,clientX:80});
  handlers.pointerdown({...mouse,clientX:12,pointerType:'touch'});
  assert.deepEqual(Object.keys(events),[]);
});

test('selecting link text prevents navigation, normal clicks and Enter still work', () => {
  let click, selection;
  const link = {addEventListener(type,fn){ if (type==='click') click=fn; }};
  runInNewContext(read('directory-view.js')+'\nselectableLink(link)',{
    link,window:{getSelection:()=>selection}
  });
  assert.equal(link.draggable,false);
  function prevented(detail) {
    let canceled = false;
    click({detail,preventDefault(){canceled=true;}});
    return canceled;
  }
  selection = {isCollapsed:false,containsNode:(node,partial)=>node===link && partial};
  assert.equal(prevented(1),true);
  assert.equal(prevented(0),false);
  selection.isCollapsed = true;
  assert.equal(prevented(1),false);
  selection = {isCollapsed:false,containsNode:()=>false};
  assert.equal(prevented(1),false);
});

test('directory text size uses the device default, remembers choices and resets', () => {
  const source = read('directory-view.js');
  const ids = ['smallerText','defaultText','largerText'];
  for (const id of ids) {
    assert.ok(read('index.html').includes('id="'+id+'"'));
    for (const t of Object.values(messages)) assert.ok(t[id]?.trim());
  }
  const init = (width,height,touch,stored) => {
    const buttons = Object.fromEntries(ids.map(id=>[id,{id}]));
    const css = {};
    const root = {dataset:{},style:{setProperty(k,v){css[k]=v;}}};
    const context = {
      document:{documentElement:root,getElementById:id=>buttons[id]},
      matchMedia:()=>({matches:touch}), screen:{width,height},
      readSize:key=>stored[key], saveSize:(key,value)=>{stored[key]=value;}
    };
    runInNewContext(source+'\ndirectoryTextSize(readSize,saveSize);',context);
    return {css,...buttons};
  };
  const stored = {};
  assert.equal(init(390,844,true,stored).css['--name-size'],'18px');
  assert.equal(init(1366,768,false,stored).css['--name-size'],'18px');
  const ui = init(820,1180,true,stored);
  assert.equal(ui.css['--name-size'],'20px');
  ui.smallerText.onclick();
  ui.smallerText.onclick();
  assert.ok(ui.smallerText.disabled);
  for (const [name,detail] of [[16,12],[18,14],[20,16],[23,18],[26,20]]) {
    assert.equal(ui.css['--name-size'],name+'px');
    assert.equal(ui.css['--detail-size'],detail+'px');
    if (name<26) ui.largerText.onclick();
  }
  assert.ok(ui.largerText.disabled);
  const restored = init(1180,820,true,stored);
  assert.equal(restored.css['--name-size'],'26px');
  restored.defaultText.onclick();
  assert.equal(restored.css['--name-size'],'20px');
  assert.equal(init(820,1180,true,stored).css['--name-size'],'20px');
  assert.equal(init(390,844,true,{textSize:'42'}).css['--name-size'],'18px');
});

test('keyboard shortcuts trigger the download link', () => {
  let keydown, calls = 0;
  runInNewContext(read('download.js'), {document:{
    addEventListener(type,fn) { if (type==='keydown') keydown=fn; },
    getElementById(id) { assert.equal(id,'offline');return {click(){calls++;}}; }
  }});
  for (const [ctrlKey,metaKey] of [[false,true],[true,false],[false,false]]) {
    keydown({ctrlKey,metaKey,key:'s',cancelable:true,preventDefault(){}});
  }
  assert.equal(calls,2);
});

test('cache and home screen assets are local', () => {
  const files = new Set();
  const self = {registration:{scope:'https://example.org/project/'},addEventListener(){}};
  runInNewContext(read('sw.js')+'\nfor (const f of files) seen.add(f);',
    { self, seen:files, importScripts(){}, RELEASE:'test' });
  for (const f of files) assert.ok(f.startsWith('./') && existsSync(f), f);
  for (const [,url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) assert.ok(files.has(url),url);
  const manifest=JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope,'./');
  assert.equal(manifest.start_url,'./');
  for (const icon of manifest.icons) assert.ok(files.has(icon.src), icon.src);
});

test('Help distinguishes automatic directory updates from fixed offline files', () => {
  const page = read('index.html');
  const file = read('offline.html');
  assert.match(page, /id="update".*data-text="checkUpdate"/);
  assert.match(page, /id="update"[\s\S]*?data-text="updates"[\s\S]*?id="offline"[\s\S]*?data-text="downloadHelp"/);
  assert.match(file, /data-text="fixedVersion"/);
  assert.doesNotMatch(file, /data-text="updates"|serviceWorker|location\.reload|id="offline"|id="update"|\bfetch\(/);
  for (const t of Object.values(messages)) {
    for (const key of ['checking','latest','updated','updateFailed','checkUpdate']) assert.ok(t[key]?.trim());
    assert.ok(t.fixedVersion.includes('HTML'));
  }
  assert.match(messages['zh-TW'].updates,/目錄會自動更新/);
  assert.equal(messages['zh-TW'].checkUpdate,'檢查更新並安裝');
  assert.match(page, /<dialog\b(?:(?!<\/dialog>)[\s\S])*id="update"/);
  assert.match(messages['zh-TW'].fixedVersion, /即使連網也不會自動更新/);
});

test('tool update hints cover tabs, installed apps and offline copies in both directories', () => {
  for (const [lang, t] of Object.entries(messages)) {
    assert.ok(t.oldVersion.includes(t.checkUpdate), lang);
    assert.match(t.oldVersion, /HTML/, lang);
  }
  for (const file of ['index.html', 'offline.html']) {
    const html = read(file);
    assert.equal(html.match(/data-text="oldVersion"/g)?.length, 2);
    assert.ok(html.includes('data-text="oldVersion">' + messages.en.oldVersion + '</p>'));
    assert.match(html, /<dialog\b[^>]*>[\s\S]*?data-text="oldVersion"[\s\S]*?<\/dialog>/);
  }
  assert.match(messages['zh-TW'].oldVersion, /重載分頁.*自動.*安裝版.*檢查更新並安裝.*HTML.*重新下載/);
  assert.match(messages['zh-TW'].updates, /安裝版.*目錄會自動更新.*不會替工具/);
  assert.match(messages.en.oldVersion, /automatically.*reload.*installed.*offline HTML/);
});

test('a download keeps the blank HTML for the displayed release', async () => {
  const file = read('offline.html');
  for (const match of [true,false]) {
    const link = {href:'./offline.html'};
    const urls = [];
    runInNewContext(read('version.js')+'\n'+read('download.js'), {
      document:{getElementById:()=>link,addEventListener(){}},
      window:{caches:{}}, navigator:{serviceWorker:{ready:Promise.resolve({scope:'https://example.org/app/'})}},
      caches:{match:async (url, options) => {
        assert.equal(options.cacheName, 'webapp:https://example.org/app/:directory');
        return new Response(match ? file : file.replace(read('version.js').trim(), "const RELEASE = 'other';"));
      }},
      URL:{createObjectURL(blob) { urls.push(blob); return 'blob:snapshot'; }}
    });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(link.href, match ? 'blob:snapshot' : './offline.html');
    if (match) assert.equal(await urls[0].text(), file);
  }
});

test('automatic checks batch updates and failed downloads keep the installed directory', async () => {
  const events = {}, calls = [], replies = [];
  let online = 2, installed = 2;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const cache = {
    match:async () => version(installed),
    addAll:async requests => {
      calls.push('install');
      assert.ok(requests.length > 5);
      if (online === 4) throw Error('incomplete download');
      installed = online;
    }
  };
  const self = {registration:{scope:'https://example.org/app/'},
    addEventListener(type, fn) { events[type] = fn; }, skipWaiting(){}, clients:{claim(){}}};
  runInNewContext(read('sw.js'), {self, Request:class {},
    caches:{open:async () => cache, keys:async () => ['webapp:https://example.org/other/:manual']},
    fetch:async url => { calls.push(url); return version(online); }});
  let ready;
  const event = {waitUntil(p) { ready = p; }, ports:[{postMessage:n => replies.push(n)}]};
  for (const stage of ['install','activate']) {
    events[stage](event);
    await ready;
  }
  assert.deepEqual(calls, []);
  for (online of [2,3,4]) {
    events.message({...event, data:'check-and-update'});
    await ready;
  }
  assert.deepEqual(calls,['./version.js','./version.js','install','./version.js','install']);
  assert.deepEqual(replies,[2,3,null]);
  assert.equal(installed,3);
});

test('the directory refreshes on opening, foreground and reconnect, preserving a search', async () => {
  let version = 9, checks = 0, reloads = 0;
  const handlers = {};
  const listen = (type,fn)=>{ handlers[type] = fn; };
  const saved = new Map();
  const elements = {update:{}, updateStatus:{dataset:{}}, language:{addEventListener:listen},
    reset:{addEventListener:listen},query:{value:'心算',addEventListener:listen},
    inspect:{disabled:false,addEventListener:listen}};
  const dialog = {open:false,addEventListener:listen};
  const document = {documentElement:{lang:'en'}, visibilityState:'visible',addEventListener:listen,
    getElementById:id => elements[id], querySelector:selector=>selector==='dialog'?dialog:{}};
  const active = {postMessage(message,[port]) {
    assert.equal(message,'check-and-update');
    checks++;
    port.postMessage(version);
  }};
  const navigator = {serviceWorker:{register:async () => ({}), ready:Promise.resolve({active})}};
  runInNewContext(read('site.js'), {document, navigator, messages, RELEASE:'v009',
    window:{addEventListener:listen}, sessionStorage:{getItem:()=>null,setItem:(k,v)=>saved.set(k,v)},
    matchLanguage:() => null, URLSearchParams, MessageChannel, setTimeout, clearTimeout,
    location:{protocol:'https:', search:'', reload:() => reloads++}});
  await handlers.pageshow();
  document.visibilityState = 'hidden';
  await handlers.visibilitychange();
  assert.equal(checks,1);
  document.visibilityState = 'visible';
  version = null; // Interrupted download
  await handlers.visibilitychange();
  assert.equal(checks,2);
  assert.equal(reloads,0);
  version = 10;
  elements.inspect.disabled = true;
  await handlers.online();
  assert.equal(checks,3);
  assert.equal(reloads,0);
  elements.inspect.disabled = false;
  handlers['versions-checked']();
  assert.equal(saved.get('webApps.pendingSearch'),'心算');
  assert.equal(reloads,1);
});

test('migration replaces only the old directory cache and refreshes only directory windows', async () => {
  const scope = 'https://example.org/webApps/';
  const old = 'webapp:'+scope+':manual', other='webapp:https://example.org/webClock/:manual';
  const removed=[],opened=[],events={};
  const pages=[scope+'?lang=ja',scope+'index.html',scope+'offline.html','https://example.org/webClock/'];
  const self={registration:{scope},addEventListener:(t,f)=>events[t]=f,clients:{
    claim(){}, matchAll:async()=>pages.map(url=>({url,navigate:async target=>opened.push(target)}))
  }};
  const caches={keys:async()=>[old,other,'webapp:'+scope+':directory'],delete:async key=>removed.push(key)};
  runInNewContext(read('sw.js'),{self,caches});
  let done;
  events.activate({waitUntil:p=>done=p});
  await done;
  assert.deepEqual(removed,[old]);
  assert.deepEqual(opened,pages.slice(0,2));
});

test('directory snapshots and live checks show at least three digits for integer releases', async()=>{
  for (const file of ['index.html','offline.html']) {
    const labels=[...read(file).matchAll(/<code dir="ltr">(v\d+)<\/code>/g)];
    assert.ok(labels.length);
    for (const [,label] of labels) assert.match(label,/^v(?:\d{3}|[1-9]\d{3,})$/);
  }
  const site=read('site.js');
  const context={URL,AbortController,setTimeout,clearTimeout};
  runInNewContext(site.slice(site.indexOf('function displayRelease'),site.indexOf('const inspect =')),context);
  for(const [raw,expected] of [['v1','v001'],['v22','v022'],['v022','v022'],['v1000','v1000'],['v1.2','v1.2']]){
    for(const id of ['big-text-board','webDemo','LuckyTop']){
      const hasFile=id==='webDemo'||id==='LuckyTop';
      context.fetch=async url=>{
        assert.equal(url,'https://peterkuo.github.io/'+id+'/'+(hasFile?'version.js':''));
        return new Response(hasFile?"const RELEASE = '"+raw+"';":"const APP_VERSION = '"+raw+"';");
      };
      if(hasFile&&raw.includes('.'))continue;
      assert.equal(await context.publishedVersion({

        href:'https://peterkuo.github.io/'+id+'/?lang=zh-TW',
        querySelector(selector){
          assert.equal(selector,'[data-version-file]');
          return id==='LuckyTop' ? {} : null;
        }
      }),expected);
    }
  }
});

test('all localized install files match the directory and are cached', () => {
  const worker = read('sw.js');
  for (const [file, contents] of Object.entries(homeFiles())) {
    assert.equal(read(file), contents, file);
    assert.ok(worker.includes("'./" + file + "'"), file);
  }
});

test('each public tool has a valid creation and release time, with localized sort controls',()=>{
  const page=read('index.html');
  for(const [row] of page.matchAll(/<a class="entry [a-z]+"[\s\S]*?<\/a>/g)){
    const [,created,modified]=row.match(/data-created="([^"]+)" datetime="([^"]+)"/)||[];
    assert.ok(Date.parse(created)<=Date.parse(modified),row);
  }
  for(const t of Object.values(messages)){
    for(const key of 'sortBy category modified created byName recent favorites star oldFirst newFirst timeTools mathTools typingTools writingTools lights measures music fun other'.split(' ')){
      assert.ok(t[key]?.trim(),key);
    }
  }
  assert.ok(read('offline.html').includes(read('directory-view.js').trim()));
  assert.doesNotMatch(read('directory-view.js'),/localhost|127\.0\.0\.1|192\.168\.|catalog\.local|catalog\.json/i);
});

test('upgrading a cached directory fills new files even if the old worker already updated version.js',async()=>{
  const events = {};
  const self = {registration:{scope:'https://example.org/app/'},
    addEventListener(type,fn){events[type]=fn;},skipWaiting(){}};
  let installed;
  const cache = {
    match:async file=>file==='./directory-view.js' ? undefined : new Response('v016'),
    addAll:async requests=>{installed=requests.map(r=>r.url);}
  };
  runInNewContext(read('sw.js'),{self,caches:{open:async()=>cache},Request:class{constructor(url){this.url=url;}}});
  let done;
  events.install({waitUntil:promise=>{done=promise;}});
  await done;
  for (const path of ['./index.html','./version.js','./home-names.js','./directory-view.js','./manifest-zh-TW.webmanifest']) {
    assert.ok(installed.includes(path),path);
  }
});

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/webApps/';
  const code = read('site.js').split('// Count public page visits only.')[1].split('// End page count.')[0];
  function simulate(url, online = true, frame = false) {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private',
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(code.slice(code.indexOf('\n')), {
      location:new URL(url), navigator:{onLine:online}, window:{self,top:frame ? {} : self},
      document, fetch:(u,options) => { hits.push([new URL(u),options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length,0);
    document.visibilityState = 'visible';
    for (let i=0; i<2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=ja&room=private#private','index.html']) {
    const hits = simulate(entry+suffix);
    assert.equal(hits.length,1);
    const [[u,options]] = hits;
    assert.equal(u.origin+u.pathname,'https://taione.goatcounter.com/count');
    assert.deepEqual([...u.searchParams.keys()],['p','t','rnd']);
    assert.equal(u.searchParams.get('p'),'/webApps/');
    assert.equal(u.searchParams.get('t'),'webApps');
    assert.equal(options.credentials,'omit');
    assert.equal(options.referrerPolicy,'origin');
  }
  for (const addr of ['file:///webApps/index.html','http://localhost/webApps/',
    'https://example.org/webApps/',entry+'other.html',entry+'offline.html',entry+'nested/']) {
    assert.equal(simulate(addr).length,0);
  }
  assert.equal(simulate(entry,false).length,0);
  assert.equal(simulate(entry,true,true).length,0);
});

test('copy is independent of navigation and offers manual copying when permission is denied',async()=>{
  const source=read('app.js');
  const target='https://peterkuo.github.io/focus-clock/?lang=zh-TW';
  let copied,manual;
  const button={},status={};
  const ctx={URL, messages, navigator:{clipboard:{writeText:async text=>{copied=text;}}},
    document:{createElement:()=>button,documentElement:{lang:'zh-TW'}},el:()=>status,
    setTimeout(){},clearTimeout(){},window:{prompt:(label,url)=>{manual=[label,url];}}};
  runInNewContext(source.slice(source.indexOf('function shareURL'),source.indexOf('const query =')),ctx);
  const entry={href:target+'&from=webApps&__launch=browser',querySelector:()=>({textContent:'專注鐘'})};
  ctx.copyButton(entry);
  await button.onclick();
  assert.equal(copied,target);
  assert.equal(status.textContent,'已複製連結 · 專注鐘');
  ctx.navigator.clipboard.writeText=async()=>{throw Error('denied');};
  await button.onclick();
  assert.deepEqual(manual,['複製連結',target]);
});

test('each published description is localized and visible in the offline copy', () => {
  const page = read('index.html');
  const single = read('offline.html');
  for (const [row,i] of [...page.matchAll(/<a class="entry [\s\S]*?<\/a>/g)].map(([s],i)=>[s,i])) {
    const key = 'summary'+i;
    // New rows from the sibling publisher have a category fallback until edited.
    if (i >= 27 && !messages.en[key]) {
      assert.match(row, /<small dir="ltr">peterkuo\.github\.io\/[\w-]+\/<\/small>/);
      assert.ok(read('app.js').includes('detail.dataset.text = directoryCategory('));
      continue;
    }
    assert.ok(row.includes('<small data-text="'+key+'">'+messages.en[key]+'</small>'));
    assert.ok(single.includes(row));
    for (const [lang,t] of Object.entries(messages)) {
      assert.ok(t[key]?.trim() && t[key] !== t['app'+i] && !/github\.io/.test(t[key]),lang+' '+key);
      if (lang !== 'en') assert.notEqual(t[key],messages.en[key]);
      assert.ok(t.copyLink && t.copied);
    }
  }
});

test('task search matches common queries and keeps URL search', () => {
  const ctx = {URL};
  const source = read('app.js');
  runInNewContext(source.slice(source.indexOf('const searchTerms'),source.indexOf('let copyTimer'))+
    '\nthis.terms=searchTerms;',ctx);
  const ids=[...read('index.html').matchAll(/<a class="entry [^"]+" href="https:\/\/peterkuo.github.io\/([\w-]+)\//g)].map(m=>m[1]);
  const t=messages['zh-TW'];
  const find=q=>ids.filter((id,i)=>ctx.matchesSearch([t['app'+i],t['summary'+i],ctx.terms[id],'https://peterkuo.github.io/'+id+'/'],q));
  assert.ok(find('自拍').includes('fill-light'));
  assert.ok(find('四季個人色彩').includes('personal-color'));
  for (const q of ['化妝','夜拍','自拍 色溫','SELFIE','fill-light/']) assert.deepEqual(find(q),['fill-light']);
  for (const q of ['計算機 照片','按鍵 透明度','錄音 音效','計算 折扣','calculator recording','calculator background']) {
    assert.ok(find(q).includes('calculator'), q);
  }
  assert.deepEqual(find('接機'),['scrolling-text','big-text-board']);
  assert.deepEqual(find('注音'),['typing-studio']);
  assert.deepEqual(find('交換 構圖'),['same-frame']);
  assert.deepEqual(find('分貝'),['sound-meter']);
  assert.deepEqual(find('找人'),['find-me']);
  assert.equal(t.app19,'心算挑戰');
  for (const query of ['心算挑戰','心算練習','自訂難度']) assert.deepEqual(find(query),['mental-math']);
  assert.deepEqual(find('防背題'),['typing-test-zh','typing-test-en']);
  for (const [query,id] of [['六下','timer'],['橡皮擦','note-paper'],['多機拼接','scrolling-text'],
    ['重聽長輩','big-text-board'],['大按鍵 +1','counter']]) assert.deepEqual(find(query),[id]);
  assert.deepEqual(find('拼接'),['scrolling-text','stitch-long']);
  assert.equal(t.app18,'極簡碼表');
  assert.equal(t.summary18,'兩個大按鍵，計時就這麼簡單。');
  for(const q of ['極簡碼表','極簡碼錶','簡易碼錶','簡易碼表','兩個大按鍵']) assert.deepEqual(find(q),['simple-stopwatch']);
  for(const q of ['碼表','碼錶']) assert.deepEqual(find(q),['stopwatch','simple-stopwatch']);
  assert.deepEqual(find('不存在的工具'),[]);
  assert.equal(ctx.shareURL('https://peterkuo.github.io/note-paper/?lang=zh-TW&from=webApps&__launch=browser'),'https://peterkuo.github.io/note-paper/?lang=zh-TW');
});

test('version and credit stay plain text in the header',()=>{
  for (const file of ['index.html','offline.html']) {
    const header=read(file).match(/<header>[\s\S]*?<\/header>/)[0];
    assert.ok(header.includes('<small class="release" dir="ltr"><span id="version"></span> by TaiOne</small>'));
    assert.doesNotMatch(header,/<a\b/);
  }
});

test('Typing Studio classroom links preserve the selected language and explain offline limits', () => {
  const file = p => readFileSync(p, 'utf8');
  for (const [locale, folder] of [['en', ''], ['zh-TW', 'zh-tw/']]) {
    const page = file('about/' + folder + 'typing-studio/index.html');
    assert.ok(page.includes('typing-studio/?lang=' + locale + '&amp;kb=zhuyin'));
    for (const dest of ['teachers/zh-tw/', 'guide/', 'charts/zh-tw.svg', 'offline.html']) {
      assert.ok(page.includes('https://peterkuo.github.io/typing-studio/' + dest), dest);
    }
    const [product, faq] = Array.from(page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g), match => JSON.parse(match[1]));
    assert.equal(product.applicationCategory, 'EducationalApplication');
    assert.ok(faq.mainEntity.some(q => /多人對戰需要連線|Multiplayer requires internet/.test(q.acceptedAnswer.text)));
    assert.doesNotMatch(page, /100% offline|IME 免疫|10 秒批次|Follow finger guides for different keyboards/i);
    assert.match(file('about/' + folder + 'index.html'), /typing-studio\//);
  }
  assert.match(file('about/cards/typing-studio.svg'), /F and J/);
  assert.equal(file('index.html').split('href="https://peterkuo.github.io/typing-studio/"').length, 2);
});

test('editorial guides survive directory regeneration with their screenshots and canonical URLs', async () => {
  const { editorialGuides, writeTraditionalGuide, writeEnglishGuide } = await import('./build-showcase.mjs');
  const { mkdtempSync, copyFileSync, unlinkSync, rmdirSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const dir = mkdtempSync(join(tmpdir(), 'guide-'));
  const file = join(dir, 'index.html');
  try {
    for (const slug of editorialGuides) {
      const english = 'about/' + slug + '/';
      copyFileSync(english + 'index.html', file);
      const translated = readFileSync(file, 'utf8');
      writeEnglishGuide({ slug }, [], dir);
      assert.equal(readFileSync(file, 'utf8'), translated);
      assert.ok(translated.includes('rel="canonical" href="https://peterkuo.github.io/webApps/' + english + '"'), slug);
      assert.ok(translated.includes('href="https://peterkuo.github.io/' + slug + '/'), slug);
      assert.doesNotMatch(translated, /file:\/\/|localhost|data:image\/png;base64/);
      for (const name of ['desktop.png', 'mobile.png']) {
        assert.ok(translated.includes('src="' + name + '"'), slug);
        assert.equal(readFileSync(english + name).toString('ascii', 1, 4), 'PNG');
      }
      const folder = 'about/zh-tw/' + slug + '/';
      copyFileSync(folder + 'index.html', file);
      const page = readFileSync(file, 'utf8');
      writeTraditionalGuide({ slug }, [], dir);
      assert.equal(readFileSync(file, 'utf8'), page);
      assert.ok(page.includes('rel="canonical" href="https://peterkuo.github.io/webApps/' + folder + '"'));
      assert.ok(page.includes('href="https://peterkuo.github.io/' + slug + '/'));
      assert.doesNotMatch(page, /下一份範本|五款範本|file:\/\/|localhost|data:image\/png;base64/);
      for (const name of ['desktop.png', 'mobile.png']) {
        assert.ok(page.includes('src="' + name + '"'));
        assert.equal(readFileSync(folder + name).toString('ascii', 1, 4), 'PNG');
      }
    }
  } finally {
    if (existsSync(file)) unlinkSync(file);
    rmdirSync(dir);
  }
});

test('bilingual board studies keep distinct before/after frames and one answer per puzzle', () => {
  for (const slug of ['checkers-brilliant', 'dots-and-boxes-brilliant', 'draughts-brilliant',
    'draughts-master', 'draughts', 'gomoku-brilliant', 'hex-brilliant', 'hive-brilliant',
    'othello-brilliant', 'quoridor-brilliant']) {
    const folders = ['about/', 'about/zh-tw/'].map(prefix => prefix + slug + '/');
    const answers = folders.map(folder => {
      const html = readFileSync(folder + 'index.html', 'utf8');
      const options = [...html.matchAll(/data-answer="(yes|no)"/g)].map(match => match[1]);
      assert.deepEqual([...options].sort(), ['no', 'yes'], folder);
      assert.match(html, /src="(?:\.\.\/){1,2}study\.js"/);
      assert.ok(html.includes('id="reset"') && html.includes('id="result"'), folder);
      const topics = [...html.matchAll(/aria-controls="(tip-\d+)"/g)].map(match => match[1]);
      assert.equal(new Set(topics).size, slug.endsWith('-brilliant') ? 4 : 3, folder);
      for (const id of topics) assert.ok(html.includes('<p id="' + id + '"><strong>'), folder + id);
      for (const [first, last] of [['desktop', 'after'], ['mobile', 'mobile-after']]) {
        const frames = [first, last].map(name => readFileSync(folder + name + '.png'));
        assert.equal(frames[1].toString('ascii', 1, 4), 'PNG');
        assert.ok(!frames[0].equals(frames[1]), folder);
        assert.ok(frames[0].subarray(16, 24).equals(frames[1].subarray(16, 24)), folder);
      }
      return options;
    });
    assert.deepEqual(answers[0], answers[1], slug);
    for (const file of ['desktop.png', 'mobile.png', 'after.png', 'mobile-after.png']) {
      assert.ok(!readFileSync(folders[0] + file).equals(readFileSync(folders[1] + file)), slug + '/' + file);
    }
  }
});

test('startup uses only the chosen language and preserves the static fallback', async () => {
  const {languageFiles} = await import('./languages.mjs');
  const {files, head} = languageFiles();
  assert.ok(read('index.html').includes(head));
  const cached = new Set();
  runInNewContext(read('sw.js') + '\nfiles.forEach(f => cached.add(f))', {
    self:{registration:{scope:'https://example.org/'},addEventListener(){}}, cached
  });
  for (const [path, text] of Object.entries(files)) {
    assert.equal(read(path), text, path);
    assert.ok(cached.has('./' + path));
  }
  const source = head.split('<script>')[1].split('</script>')[0];
  for (const [search, saved, browser, code] of [
    ['?lang=ar','en','zh-TW','ar'], ['', 'zh-HK','en','zh-TW'],
    ['',null,'zh-Hans','zh-CN'], ['', 'bad','ja','ja'], ['',null,'xx','en']
  ]) {
    const calls = [];
    const root = {setAttribute(){},removeAttribute(){},hasAttribute:()=>true,classList:{add(){}}};
    const start = runInNewContext(source + '\ndirectoryStart', {
      document:{documentElement:root,title:'App directory'},
      location:{search}, navigator:{language:browser}, URLSearchParams,
      localStorage:{getItem(){ if (!saved) throw Error('blocked'); return saved; }},
      setTimeout, clearTimeout, AbortController,
      fetch:async path=>{calls.push(path);return new Response(files[path.slice(2)]);}
    });
    assert.equal(root.lang,code);
    assert.equal(root.dir,code==='ar'?'rtl':'ltr');
    assert.ok(await start.ready);
    assert.deepEqual(calls,['./i18n/'+code+'.json']);
    start.fallback();
    assert.equal(root.lang,'en');
    assert.equal(root.dir,'ltr');
  }
});

test('featured keyboard uses the 18 Typing Studio defaults and standard finger positions', () => {
  const source = read('app.js');
  const layouts = JSON.parse(source.split('const typingLayouts = ')[1].split(';\n')[0]);
  assert.deepEqual(Object.keys(layouts).sort(), Object.keys(messages).sort());
  const defaults = 'en_qwerty zhuyin zh_pinyin ja_romaji ko_2set es_qwerty pt_qwerty fr_azerty de_qwertz it_qwerty ru_jcuken tr_q ar_101 hi_inscript en_qwerty id_qwerty vi_telex th_kedmanee';
  const order = 'en zh-TW zh-CN ja ko es pt fr de it ru tr ar hi bn id vi th'.split(' ');
  assert.equal(order.map(l => layouts[l][0]).join(' '), defaults);
  const geometry = JSON.parse(source.split('const typingGeometry = ')[1].split(';\n')[0]);
  const guides = JSON.parse(source.split('const typingGuides = ')[1].split(';\n')[0]);
  for (const [lang, [,keys,shape,zone]] of Object.entries(layouts)) {
    const {centers, fingers} = geometry[shape];
    const {target, curve} = guides[zone];
    assert.equal(keys.length,30);
    assert.equal(zone,lang === 'de' ? 'lp' : 'ri');
    assert.equal(target,lang === 'de' ? 20 : 5);
    const [, ,x,y] = fingers.find(([id])=>id===zone);
    assert.ok(curve.startsWith('M '+x+' '+y+' Q '));
    assert.deepEqual(curve.split(' ').slice(-2).map(Number),centers[target]);
  }
  assert.equal(layouts['zh-TW'][1][5],'ㄗ');
  assert.equal(layouts.de[1][20],'Y');
  assert.equal(layouts.fr[1].slice(0,6).join(''),'AZERTY');
  const picks = source.split('const FEATURED_SLUGS = [')[1].split('];')[0].match(/[a-z0-9-]+/g);
  assert.equal(picks.length,17);
  assert.equal(new Set(picks).size,picks.length);
  assert.deepEqual(picks.slice(0,2),['img-kb-fit','sync-check']);
  assert.ok(picks.includes('find-me') && !picks.includes('typing-studio'));
});

test('bilingual About picks link each featured tool and its guide once', async () => {
  const { AUTHOR_PICKS } = await import('./showcase-data.mjs');
  const slugs = AUTHOR_PICKS.map(p => p.slug);
  assert.equal(new Set(slugs).size,10);
  assert.equal(slugs.length,10);
  assert.deepEqual(slugs.slice(0,3),['typing-studio','img-kb-fit','sync-check']);
  for (const lang of ['en','zh-TW']) {
    const dir = lang === 'en' ? '' : 'zh-tw/';
    const section = read('about/'+dir+'index.html').split('id="picks-title"')[1].split('</section>')[0];
    assert.equal(section.split('class="pick-card"').length-1,slugs.length);
    for (const slug of slugs) {
      assert.equal(section.split('href="https://peterkuo.github.io/'+slug+'/?lang='+lang+'"').length-1,1);
      assert.equal(section.split('href="https://peterkuo.github.io/webApps/about/'+dir+slug+'/"').length-1,1);
    }
  }
});

test('browse order covers each entry once, respects regions and keeps board variants together', () => {
  const {groups,keys,labels} = runInNewContext(read('directory-view.js')+
    '\n({groups:browseGroups,keys:browseLabelKeys,labels:browseLabels})');
  const places = new Map();
  for (const [key,list] of Object.entries(groups)) {
    for (const id of list) {
      assert.ok(!places.has(id), 'duplicate '+id);
      places.set(id,key);
    }
  }
  for (const [entry] of read('index.html').matchAll(/<a class="entry [^>]+>/g)) {
    const id = new URL(entry.match(/href="([^"]+)"/)[1]).pathname.split('/')[1];
    const region = entry.match(/data-region="([A-Z]+)"/)?.[1];
    assert.ok(places.has(id),id);
    if (region) assert.equal(places.get(id),'region_'+region,id);
    else assert.ok(!places.get(id).startsWith('region_'),id);
    places.delete(id);
  }
  assert.deepEqual([...places.keys()],[]);
  for (const id of groups.board.filter(id=>!/-master$|-brilliant$/.test(id))) {
    const family = [id,id+'-master',id+'-brilliant'].filter(x=>groups.board.includes(x));
    const start = groups.board.indexOf(id);
    assert.deepEqual([...groups.board.slice(start,start+family.length)],family);
  }
  for (const code of Object.keys(messages)) {
    assert.equal(labels[code].length,keys.length,code);
    assert.ok(labels[code].every(label=>label.trim()),code);
  }
});

test('Explore topics expose each filter once and localize every control', () => {
  const app = read('app.js');
  const block = app.slice(app.indexOf('const topicLabels ='),app.indexOf('const TAG_SETS ='));
  const tags = JSON.parse(app.match(/const TAGS = (\[.*?\]);/)[1]);
  const {topicTags,topicLabels,browseTags,browseGroups} = runInNewContext(
    read('directory-view.js')+'\n'+block+'\n({topicTags,topicLabels,browseTags,browseGroups})');
  assert.deepEqual([...topicTags.flat(),'audience','regional'].sort(),tags.sort());
  assert.equal(new Set(tags).size,tags.length);
  for (const key of browseTags) assert.ok(browseGroups[key]?.length,key);
  for (const lang of Object.keys(messages)) {
    assert.equal(topicLabels[lang].length,topicTags.length+2,lang);
    assert.ok(topicLabels[lang].every(name=>name.trim()),lang);
  }
});

test('regional purposes cover exactly the regional directory and all translations', () => {
  const app = read('app.js');
  const data = app.slice(app.indexOf('const regionalUses ='),app.indexOf('function readPurpose()'));
  const {regionalUses,usesById,purposeKeys,purposeNames} = runInNewContext(data+
    '\n({regionalUses,usesById,purposeKeys,purposeNames})');
  const regional = [...read('index.html').matchAll(/<a class="entry [^"]+" [^>]*data-region="[A-Z]{2}"[^>]*>/g)]
    .map(([a])=>new URL(a.match(/href="([^"]+)"/)[1]).pathname.split('/')[1]);
  assert.deepEqual([...usesById.keys()].sort(),regional.sort());
  assert.deepEqual(Object.keys(regionalUses),[...purposeKeys]);
  for (const ids of Object.values(regionalUses)) assert.equal(ids.length,new Set(ids).size);
  for (const code of Object.keys(messages)) {
    assert.equal(purposeNames[code].length,purposeKeys.length+3,code);
    assert.ok(purposeNames[code].every(s=>s.trim()),code);
  }
  assert.ok(usesById.get('ie-vat-split').includes('vat'));
  assert.ok(usesById.get('tw-post-calc').includes('post'));
  assert.deepEqual([...usesById.get('dk-opsigelse')].sort(),['rent','work']);
});

test('regional languages are additive, discoverable and linked to the intended product', () => {
  const read = name => readFileSync(name, 'utf8');
  const apps = [...read('index.html').matchAll(/<a class="entry [^"]+"([^>]*)>/g)].map(([,attrs]) => ({
    slug: attrs.match(/github\.io\/([\w-]+)\//)[1],
    region: attrs.match(/data-region="([A-Z]{2})"/)?.[1]
  }));
  const sitemap = read('sitemap.xml');
  const paths = regionalPaths(apps);
  for (const {slug} of apps) {
    for (const dir of ['', 'zh-tw/']) {
      const page = read('about/' + dir + slug + '/index.html');
      assert.ok(page.includes('name="editorial-guide" content="' + slug + '"'), slug);
      if (!dir) assert.ok(page.includes('route.js'), slug);
    }
  }
  for (const path of paths) {
    const folder = 'about/' + path;
    const slug = path.split('/')[1];
    const page = read(folder + 'index.html');
    const url = 'https://peterkuo.github.io/webApps/' + folder;
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), path);
    assert.ok(page.includes('https://peterkuo.github.io/' + slug + '/?lang='), path);
    const offline = slug === 'big-text-board' ? 'bigTextBoard.html' : 'offline.html';
    assert.ok(page.includes('/LICENSE') && page.includes('href="https://peterkuo.github.io/' + slug + '/' + offline + '"') && page.includes('<details>'), path);
    for (const base of ['about/', 'about/zh-tw/']) {
      assert.ok(read(base + slug + '/index.html').includes('href="' + url + '"'), path);
      assert.ok(page.includes('href="https://peterkuo.github.io/webApps/' + base + slug + '/"'), path);
    }
    for (const f of ['desktop.png', 'mobile.png']) {
      assert.equal(readFileSync(folder + f).toString('ascii', 1, 4), 'PNG');
    }
    assert.doesNotMatch(page, /file:\/\/|localhost|_codex-review|project-docs|Antigravity/i);
  }
});

test('Typing Studio guides teach the same three keys and expose the lesson before JavaScript runs', () => {
  const origin = 'https://peterkuo.github.io/';
  for (const [folder, locale, entry] of [['', 'en', 'en'], ['zh-tw/', 'zh-TW', 'zh-tw']]) {
    const path = 'about/' + folder + 'typing-studio/';
    const url = origin + 'webApps/' + path;
    const source = readFileSync(path + 'index.html', 'utf8');
    const title = source.match(/<title>([^<]+)<\/title>/)[1];
    const heading = source.match(/<h1>([^<]+)<\/h1>/)[1];
    const description = source.match(/<meta name="description" content="([^"]+)"/)[1];
    assert.equal(source.match(/<h1\b/g).length, 1);
    assert.match(title, folder ? /注音盲打.*螢幕/ : /Zhuyin.*English Keyboard/);
    assert.ok(source.includes('rel="canonical" href="' + url + '"'));
    assert.ok(readFileSync('sitemap.xml', 'utf8').includes('<loc>' + url + '</loc>'));
    for (const [meta, value] of [['title', title], ['description', description], ['image', url + 'desktop.png']]) {
      assert.ok(source.includes('property="og:' + meta + '" content="' + value + '"'));
      assert.ok(source.includes('name="twitter:' + meta + '" content="' + value + '"'));
    }
    const schema = [...source.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    const article = schema.find(x => x['@type'] === 'Article');
    assert.equal(article.headline, heading);
    assert.equal(article.inLanguage, locale);
    assert.equal(article.description, description);
    assert.equal(article.url, url);
    assert.equal(article.about.url, origin + 'typing-studio/');
    assert.ok(source.includes('href="' + origin + 'typing-studio/lang/' + entry + '/"'));
    const expected = folder ? ['左手無名指','右手中指','左手中指'] : ['Left ring','Right middle','Left middle'];
    const keys = [...source.matchAll(/data-key="(\d)"><kbd>\1<\/kbd><b>(.)<\/b><span>([^<]+)<\/span>/gu)];
    assert.equal(keys.map(m => m[1]).join(''), '283');
    assert.equal(keys.map(m => m[2]).join(''), 'ㄉㄚˇ');
    assert.deepEqual(keys.map(m => m[3]), expected);
  }
});

test('regional guides keep search, social and language links aligned', () => {
  const titles = new Set();
  for (const slug of ['tw-labor-audit', 'jp-rirekisho', 'us-plan-showdown']) {
    const dirs = slug === 'jp-rirekisho' ? ['', 'zh-tw/', 'ja/'] : ['', 'zh-tw/'];
    for (const dir of dirs) {
      const page = read('about/' + dir + slug + '/index.html');
      const title = page.match(/<title>(.*?)<\/title>/)[1];
      const description = page.match(/name="description" content="([^"]+)"/)[1];
      assert.equal((page.match(/<h1>/g) || []).length, 1);
      assert.ok(!titles.has(title));
      titles.add(title);
      for (const prefix of ['og:', 'twitter:']) {
        assert.ok(page.includes(prefix + 'title" content="' + title + '"'), slug);
        assert.ok(page.includes(prefix + 'description" content="' + description + '"'), slug);
      }
      for (const other of dirs) {
        const url = 'https://peterkuo.github.io/webApps/about/' + other + slug + '/';
        const lang = other === '' ? 'en' : other === 'ja/' ? 'ja' : 'zh-Hant';
        if (dir === other) assert.ok(page.includes('rel="canonical" href="' + url + '"'));
        assert.ok(page.includes('hreflang="' + lang + '" href="' + url + '"'), slug);
      }
    }
  }
});
