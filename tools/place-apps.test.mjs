import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,rmSync,mkdirSync,copyFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {autoPlace,placeApps,planPlacement} from './place-apps.mjs';

const read=f=>readFileSync(f,'utf8');
const base={html:read('index.html'),view:read('directory-view.js'),app:read('app.js')};
function fixture(...entries) {
  const rows=entries.map(([id,region])=>'<a class="entry forest" href="https://peterkuo.github.io/'+id+'/"'+
    (region?' data-region="'+region+'"':'')+'></a>').join('\n');
  return {...base,html:base.html+rows};
}

test('pure updates bypass the bridge, leaving previous choices byte-identical',()=>{
  assert.deepEqual(autoPlace({bridge:'tools/verify.mjs'}),[]);
  assert.deepEqual(planPlacement(base),{view:base.view,app:base.app,placed:[]});
});

test('new variants stay adjacent in family order, even when delivered backwards',()=>{
  const f=fixture(['samplegame-brilliant'],['samplegame-master'],['samplegame']);
  const plan=planPlacement(f,['samplegame-brilliant','samplegame-master','samplegame']
    .map(slug=>({slug,category:'board'})));
  assert.match(plan.view,/board: '[^']*samplegame samplegame-master samplegame-brilliant/);
  assert.match(plan.app,/board: new Set\([^\n]*samplegame-master/);
  assert.deepEqual(planPlacement({...f,...plan}).placed,[]);
});

test('honors anchors within the same batch; a missing category or bad region stops the plan',()=>{
  const f=fixture(['freshitem'],['nextitem']);
  const plan=planPlacement(f,{entries:[{slug:'freshitem',category:'notes',before:'nextitem'},
    {slug:'nextitem',category:'notes',after:'note-paper',tags:['study']}]});
  assert.match(plan.view,/note-paper freshitem nextitem scratch-paper/);
  assert.throws(()=>planPlacement(f),/missing category/);
  assert.throws(()=>planPlacement(f,[{slug:'freshitem',category:'notes',after:'nextitem'},
    {slug:'nextitem',category:'notes',after:'freshitem'}]),/cyclic/);
  assert.throws(()=>planPlacement(f,{slug:'freshitem',region:'IE'}),/region mismatch/);
  assert.throws(()=>planPlacement(f,{slug:'freshitem',category:'notes',tags:['picks']}),/unsupported tag/);
  assert.throws(()=>planPlacement(f,{slug:'note-paper',category:'board'}),/conflict/);
});

test('regional placement uses explicit purposes or recognizable tasks, not country prefixes',()=>{
  const f=fixture(['new-vat-tool','IE'],['local-case','TW'],['new-post-check','GB']);
  const plan=planPlacement(f,{slug:'local-case',category:'regional',region:'TW',purposes:['rent','work']});
  assert.match(plan.view,/ie-vat-split new-vat-tool/);
  assert.match(plan.view,/uk-royalmail-size new-post-check/);
  for (const k of ['rent','work']) assert.ok(plan.app.split('const regionalUses = {')[1]
    .split('\n').find(line=>line.startsWith('  '+k+':')).includes('local-case'));
  assert.throws(()=>planPlacement(f),/missing or invalid purposes/);
  assert.throws(()=>planPlacement(f,{slug:'local-case',purposes:['unknown']}),/purposes/);
});

test('isolated dry run, bridge and second pass do not touch About or unrelated files',t=>{
  const dir=mkdtempSync(join(tmpdir(),'webapps-place-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const f=fixture(['sample-timer']);
  for(const [name,value] of Object.entries({'index.html':f.html,'app.js':f.app,'directory-view.js':f.view,'about.html':'keep'}))
    writeFileSync(join(dir,name),value);
  mkdirSync(join(dir,'tools'));
  copyFileSync('tools/place-apps.mjs',join(dir,'tools/place-apps.mjs'));
  assert.equal(placeApps({dir,check:true}).ok,false);
  assert.equal(read(join(dir,'app.js')),f.app);
  const bridge=join(dir,'bridge.mjs');
  writeFileSync(bridge,"import {placeApps} from './tools/place-apps.mjs';import {readFileSync} from 'node:fs';"+
    "const {entries}=JSON.parse(readFileSync(0));if(entries.length!==1||entries[0].slug!=='sample-timer')throw Error();"+
    "placeApps({input:{slug:'sample-timer',category:'time',after:'timer'}});");
  assert.equal(autoPlace({dir,bridge}).length,2);
  assert.match(read(join(dir,'directory-view.js')),/ timer sample-timer /);
  assert.equal(placeApps({dir,check:true}).ok,true);
  assert.deepEqual(autoPlace({dir,bridge}),[]);
  assert.equal(read(join(dir,'about.html')),'keep');
});
