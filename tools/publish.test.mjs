import { test } from 'node:test';
import assert from 'node:assert/strict';
import { afterPublish } from './publish.mjs';

const origin = 'https://github.com/peterkuo/webApps.git';
const head = 'a'.repeat(40);
const previous = 'b'.repeat(40);
function remotes(fetchURL, pushURL = fetchURL) {
  return (...args) => {
    assert.equal(args[0],'remote');
    assert.equal(args[1],'get-url');
    assert.ok(args.includes('--all'));
    assert.equal(args.at(-1),'origin');
    return args.includes('--push') ? pushURL : fetchURL;
  };
}

test('a directory push forwards the full range exactly once, preserving the environment',()=>{
  for (const url of [origin,'git@github.com:peterkuo/webApps.git','ssh://git@github.com/peterkuo/webApps']) {
    const calls=[];
    afterPublish(head,previous,remotes(url),(...args)=>calls.push(args));
    assert.deepEqual(calls,[[process.execPath,[
      '../webapp-kit/tools/sitemap-sync.mjs','--after-directory',head,previous
    ],{stdio:'inherit'}]]);
  }
});

test('same-commit retries let the coordinator recover the original range',()=>{
  for (const before of [head,null]) {
    const calls=[];
    afterPublish(head,before,remotes(origin),(_,argv)=>calls.push(argv));
    assert.deepEqual(calls,[['../webapp-kit/tools/sitemap-sync.mjs','--after-directory',head]]);
  }
});

test('local builds, forks, mixed destinations and extra remotes never contact the coordinator',()=>{
  for (const other of ['../staging.git','https://github.com/other/webApps.git',
    'https://github.com/peterkuo/webApps-copy.git',origin+'\n'+origin]) {
    for (const git of [remotes(other),remotes(origin,other),remotes(other,origin)]) {
      afterPublish(head,previous,git,()=>assert.fail('unexpected sitemap call'));
    }
  }
});

test('a failed check reports the published commit and leaves a retry, without repushing',()=>{
  let attempts=0;
  const run=()=>{ attempts++; throw Error('pending'); };
  assert.throws(()=>afterPublish(head,previous,remotes(origin),run),error=>
    error.message.includes(head) && error.message.includes('Sitemap verification pending') &&
    error.message.includes('Retry node tools/publish.mjs') && error.cause.message==='pending');
  assert.equal(attempts,1);
});
