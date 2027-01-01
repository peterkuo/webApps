import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';

const legacy = {
  board:'twoPlayer', mahjong:'cardGames', cards:'cardGames', puzzle:'puzzles', retroGames:'retroGames',
  party:'partyGames', typing:'typingTools', study:'typingTools', music:'music',
  photo:'lights', notes:'writingTools', pdf:'writingTools', present:'writingTools',
  data:'writingTools', security:'writingTools', time:'timeTools', plan:'timeTools',
  measure:'measures', utility:'fun', care:'fun', calm:'calm', quotes:'quotes',
  calc:'mathTools', finance:'mathTools'
};
const regionalTags = {
  pay:'finance', work:'law', tax:'finance', business:'finance', vat:'finance',
  rent:'law', property:'finance', invest:'finance', health:'care', transport:'utility',
  post:'measure', residency:'law', daily:'utility'
};
const purposeHints = {
  post:'post|postage|shipping|parcel|postnord|royalmail|dhl|ship',
  vat:'vat|gst|iva|mva|btw|moms|mwst|hst', pay:'payroll|salary|paycheck|payslip',
  work:'severance|overtime|leave|redundancy', rent:'rent|rental|tenant|tenancy|lease',
  invest:'pension|retirement|invest', residency:'visa|residency|citizenship',
  transport:'traffic|vehicle|mileage|car', property:'mortgage|property|land',
  health:'medical|health|medicare', business:'freelance|business', tax:'income-tax|tax'
};
const hints = {
  mahjong:'mahjong|riichi', cards:'poker|solitaire|cards', board:'chess|xiangqi|gomoku|shogi|checkers',
  puzzle:'puzzle|sudoku', party:'party|charades', typing:'typing|keyboard', study:'study|math|flashcard',
  music:'music|chord|tuner|metronome', photo:'photo|image|camera', notes:'notes|notebook|kanban',
  pdf:'pdf', present:'teleprompter|presentation', data:'csv|json|sql|regex', security:'password|totp|encrypt',
  time:'timer|stopwatch|clock', plan:'calendar|planner|schedule', measure:'ruler|measure',
  care:'health|medical', calm:'relax|breath', quotes:'quotes', finance:'loan|mortgage|invest|budget',
  calc:'calc|calculator'
};
function hint(id,rules) {
  return Object.keys(rules).find(k => new RegExp('(?:^|-)(?:'+rules[k]+')(?:-|$)').test(id));
}
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function requireField(ok,id,reason) {
  if (!ok) throw Error(id+': '+reason);
}

// Only read the literal lists owned by this directory. Never evaluate a submitted file.
function table(source,name) {
  const match = source.match(new RegExp('const '+name+' = \\{[\\s\\S]*?\\n\\};'));
  requireField(match,name,'table missing');
  const rows = new Map();
  for (const line of match[0].split('\n').slice(1,-1)) {
    const parts = line.match(/^  (\w+): (?:new Set\()?(?:\[([^\]]*)\]|'([^']*)'\.split\(' '\))\)?,?\r?$/);
    requireField(parts && !rows.has(parts[1]),name,'unexpected row format');
    const ids = parts[3] !== undefined ? parts[3].split(' ').filter(Boolean)
      : [...parts[2].matchAll(/['"]([^'"]+)['"]/g)].map(m=>m[1]);
    rows.set(parts[1],{line,ids,original:ids.slice(),words:parts[3] !== undefined});
  }
  return rows;
}
function render(source,rows) {
  for (const {line,ids,original,words} of rows.values()) {
    if (ids.length === original.length) continue;
    const next = words ? line.replace(/'[^']*'/,"'"+ids.join(' ')+"'")
      : line.replace(/\]/,(original.length?',':'')+ids.slice(original.length).map(id=>"'"+id+"'").join(',')+']');
    source=source.replace(line,()=>next);
  }
  return source;
}
function locations(rows,unique=false) {
  const index = new Map();
  for (const [key,{ids}] of rows) for (const id of ids) {
    requireField(!unique || !index.has(id),id,'duplicate category');
    if (!index.has(id)) index.set(id,[]);
    index.get(id).push(key);
  }
  return index;
}
function listing(html) {
  const entries=new Map();
  for (const [anchor] of html.matchAll(/<a class="entry [^>]+>/g)) {
    const id=anchor.match(/href="https:\/\/peterkuo\.github\.io\/([a-z0-9-]+)\/"/)?.[1];
    const region=anchor.match(/data-region="([A-Z]{2})"/)?.[1] || '';
    requireField(id && slugPattern.test(id) && !entries.has(id) &&
      (!anchor.includes('data-region') || region),id,'invalid or duplicate directory row');
    entries.set(id,region);
  }
  requireField(entries.size,'index.html','empty directory');
  return entries;
}
function strings(value,id,key) {
  if (value === undefined) return [];
  requireField(Array.isArray(value) && value.every(v=>typeof v==='string') &&
    new Set(value).size===value.length,id,'invalid '+key);
  return value;
}
function variant(id) {
  return id.endsWith('-master')?'master':id.endsWith('-brilliant')?'brilliant':'standard';
}
function family(id) { return id.replace(/-(master|brilliant)$/,''); }
const ranks=['standard','master','brilliant'];
function insert(ids,spec,uses,category) {
  const {slug:id,after,before,series}=spec;
  const base=series || family(id);
  const rank=ranks.indexOf(spec.variant || variant(id));
  requireField(rank>=0 && !(after && before),id,'variant or conflicting anchors');
  let at=ids.length;
  if (before || after) {
    at=ids.indexOf(before || after);
    requireField(at>=0,id,'anchor outside category');
    if (after) at++;
  } else {
    const related=ids.filter(other=>family(other)===base);
    if (related.length) {
      const next=related.find(other=>ranks.indexOf(variant(other))>rank);
      at=next ? ids.indexOf(next) : ids.indexOf(related.at(-1))+1;
    } else if (category.startsWith('region_')) {
      const primary=spec.purposes[0];
      const neighbor=ids.findLast(other=>uses.get(primary).ids.includes(other));
      if (neighbor) at=ids.indexOf(neighbor)+1;
      else {
        const order=Object.keys(regionalTags);
        const next=ids.find(other=>order.findIndex(k=>uses.get(k).ids.includes(other))>order.indexOf(primary));
        if (next) at=ids.indexOf(next);
      }
    } else {
      const neighbor=ids.findLast(other=>other.split('-')[0]===id.split('-')[0]);
      if (neighbor) at=ids.indexOf(neighbor)+1;
    }
  }
  ids.splice(at,0,id);
}

export function planPlacement({html,view,app},input=[]) {
  const entries=listing(html);
  const specs=new Map();
  for (const spec of Array.isArray(input)?input:input?.entries ?? [input]) {
    const id=spec?.slug;
    requireField(entries.has(id) && !specs.has(id),id,'missing or duplicate input row');
    requireField(!spec.region || spec.region===entries.get(id),id,'region mismatch');
    for (const key of ['series','before','after']) if (spec[key]!==undefined)
      requireField(typeof spec[key]==='string' && slugPattern.test(spec[key]),id,'invalid '+key);
    specs.set(id,spec);
  }
  const groups=table(view,'directoryGroups'), browse=table(view,'browseGroups');
  const tags=table(app,'TAG_SETS'), uses=table(app,'regionalUses');
  const old=locations(groups,true), positions=locations(browse,true), classified=locations(uses);
  const placed=[];
  const pending=new Map();
  for (const [id,region] of entries) {
    const existing=positions.get(id)?.[0];
    const spec=specs.get(id) || {};
    const requested=spec.category;
    if (region) requireField(browse.has('region_'+region) && (!requested || requested==='regional'),id,'unsupported region/category');
    else requireField(!requested || Object.hasOwn(legacy,requested),id,'unknown category');
    if (existing) {
      requireField(region ? existing==='region_'+region : !existing.startsWith('region_') &&
        (!requested || existing===requested),id,'existing placement conflict');
      continue;
    }
    const previous=old.get(id)?.[0];
    const extra=strings(spec.tags,id,'tags');
    let purposes=strings(spec.purposes,id,'purposes');
    if (!purposes.length) purposes=classified.get(id) || [];
    if (region && !purposes.length) {
      const inferred=hint(id,purposeHints);
      if (inferred) purposes=[inferred];
    }
    requireField(Boolean(region)===Boolean(purposes.length) && purposes.every(k=>uses.has(k)),id,'missing or invalid purposes');
    const related=positions.get(spec.series || family(id))?.[0];
    const section=region ? 'region_'+region : requested ||
      related || hint(id,hints) || extra.find(k=>Object.hasOwn(legacy,k)) ||
      Object.keys(legacy).find(k=>tags.get(k)?.ids.includes(id)) ||
      Object.keys(legacy).find(k=>legacy[k]===previous);
    requireField(browse.has(section) && (region || Object.hasOwn(legacy,section)),id,'missing category');
    const primary=region ? regionalTags[purposes[0]] : section;
    const fallback=region ? ({law:'writingTools',finance:'mathTools',measure:'measures',care:'fun',utility:'fun'})[primary] : legacy[section];
    if (!previous) groups.get(fallback).ids.push(id);
    for (const purpose of purposes) if (!uses.get(purpose).ids.includes(id)) uses.get(purpose).ids.push(id);
    const allTags=new Set([...extra,...(region ? purposes.map(k=>regionalTags[k]) : [section])]);
    for (const key of allTags) {
      if (key==='regional' && region || key==='master-ai' && variant(id)==='master' ||
          key==='brilliant' && variant(id)==='brilliant') continue;
      if (key===section && !tags.has(key)) continue; // computed from browseIndex
      requireField(tags.has(key) && key!=='picks',id,'unsupported tag '+key);
      if (!tags.get(key).ids.includes(id)) tags.get(key).ids.push(id);
    }
    pending.set(id,{...spec,slug:id,section,purposes});
  }
  while (pending.size) {
    const size=pending.size;
    for (const [id,spec] of pending) {
      if (pending.has(spec.after || spec.before)) continue;
      insert(browse.get(spec.section).ids,spec,uses,spec.section);
      placed.push(id);
      pending.delete(id);
    }
    requireField(size!==pending.size,[...pending.keys()].join(','),'cyclic anchors');
  }
  return {placed,view:render(render(view,groups),browse),app:render(render(app,tags),uses)};
}

export function placeApps({dir='.',input=[],check=false}={}) {
  const read=name=>readFileSync(join(dir,name),'utf8');
  const html=read('index.html'), view=read('directory-view.js'), app=read('app.js');
  const plan=planPlacement({html,view,app},input);
  const writes=[['app.js',app,plan.app],['directory-view.js',view,plan.view]].filter(([,a,b])=>a!==b);
  if (writes.length && !check) {
    requireField(read('index.html')===html && read('app.js')===app && read('directory-view.js')===view,'placement','source changed');
    // Write the position last so an interrupted run can be retried.
    for (const [name,,text] of writes) writeFileSync(join(dir,name),text);
  }
  return {ok:!check || !writes.length,changed:Boolean(writes.length),placed:plan.placed,files:writes.map(([name])=>name)};
}


export function autoPlace({dir='.',bridge=join(dir,'../webapp-kit/tools/directory-placement.mjs')}={}) {
  const view=readFileSync(join(dir,'directory-view.js'),'utf8');
  const existing=locations(table(view,'browseGroups'),true);
  const entries=[...listing(readFileSync(join(dir,'index.html'),'utf8')).keys()]
    .filter(slug=>!existing.has(slug)).map(slug=>({slug}));
  if (!entries.length) return [];
  if (!existsSync(bridge)) return placeApps({dir}).files;
  const files=['directory-view.js','app.js'];
  const before=files.map(name=>readFileSync(join(dir,name)));
  execFileSync(process.execPath,[resolve(bridge),'--input','-'],{
    cwd:dir,input:JSON.stringify({entries}),stdio:['pipe','inherit','inherit']
  });
  requireField(placeApps({dir,check:true}).ok,'placement','incomplete bridge result');
  return files.filter((name,i)=>!before[i].equals(readFileSync(join(dir,name))));
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try {
    let input=[],check=false;
    const args=process.argv.slice(2);
    while (args.length) {
      const flag=args.shift();
      if (flag==='--check') check=true;
      else if (flag==='--input' && args.length) {
        const file=args.shift();
        const data=readFileSync(file==='-'?0:file,'utf8');
        try { input=JSON.parse(data.replace(/^\uFEFF/,'')); }
        catch { throw Error('invalid placement JSON'); }
      } else throw Error('usage: node tools/place-apps.mjs [--check] [--input file|-]');
    }
    const result=placeApps({input,check});
    console.log(JSON.stringify(result));
    if (!result.ok) process.exitCode=1;
  } catch (error) {
    console.log(JSON.stringify({ok:false,changed:false,placed:[],error:error.message}));
    process.exitCode=1;
  }
}
