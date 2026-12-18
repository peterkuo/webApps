'use strict';

function canApplyUpdate() {
  return !document.getElementById('query').value && !document.getElementById('inspect').disabled;
}

const canonical = document.querySelector('link[rel="canonical"]');
const home = canonical.href;
const requested = matchLanguage(new URLSearchParams(location.search).get('lang'));
if (requested) canonical.href = home + '?lang=' + requested;
document.getElementById('language').addEventListener('change', () => { canonical.href = home; });

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const button = document.getElementById('update');
  const status = document.getElementById('updateStatus');
  const workers = navigator.serviceWorker;
  workers.register('./sw.js', {updateViaCache:'none'})
    .catch(error => console.warn('Offline cache unavailable', error));

  function report(key) {
    status.dataset.text = key;
    status.textContent = messages[document.documentElement.lang][key];
  }

  button.hidden = false;
  button.onclick = async () => {
    if (button.disabled) return;
    button.disabled = true;
    report('checking');
    const channel = new MessageChannel();
    let timer;
    try {
      const version = await new Promise((resolve, reject) => {
        timer = setTimeout(reject, 30000);
        channel.port1.onmessage = event => resolve(event.data);
        workers.ready.then(reg => {
          reg.active.postMessage('check-and-update', [channel.port2]);
        }).catch(reject);
      });
      if (!Number.isInteger(version)) throw Error('Update unavailable');
      if (version <= Number(RELEASE.slice(1))) report('latest');
      else {
        report('updated');
        // Only reload while the person who requested the update is still here.
        if (document.visibilityState === 'visible' && document.querySelector('dialog').open &&
            canApplyUpdate()) location.reload();
      }
    } catch {
      report('updateFailed');
    } finally {
      clearTimeout(timer);
      channel.port1.close();
      button.disabled = false;
    }
  };
}

// A user-requested check reads public text only. It never installs an app.
async function publishedVersion(entry) {
  const url = new URL(entry.href);
  if (url.origin !== 'https://peterkuo.github.io' || !/^\/[\w-]+\/$/.test(url.pathname)) throw Error('Unexpected site');
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),25000);
  async function read(file) {
    const response = await fetch(url.href+file, {
      cache:'no-store', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer', signal:controller.signal
    });
    if (!response.ok) throw Error('Unavailable');
    return (await response.text()).replaceAll('\r\n','\n');
  }
  try {
    const id = url.pathname.split('/')[1];
    if (/^web/.test(id)) {
      const file = await read('version.js');
      const match = file.match(/\bRELEASE\s*=\s*['"](v\d+)['"]/);
      if (!match) throw Error('Missing version');
      return match[1];
    }
    const html = await read('');
    const version = html.match(/\bAPP_VERSION\s*=\s*['"](v[\d.]+)['"]/);
    if (version) return version[1];
    // Match the dashboard's content ID for pages without a release label.
    const paths = new Set();
    for (const m of html.matchAll(/<(?:script|link)\b[^>]*?\s(?:src|href)=["'](?:\.\/)?([^"'?#]+)[^"']*["']/gi)) {
      if (/^(?:[\w-]+\.(?:js|css)|js\/[\w-]+\.js)$/.test(m[1])) paths.add(m[1]);
    }
    const parts = [html];
    for (const path of [...paths].sort()) parts.push(path,await read(path));
    const bytes = new TextEncoder().encode(parts.join('\0'));
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    return '#'+[...digest.slice(0,4)].map(n=>n.toString(16).padStart(2,'0')).join('');
  } finally {
    clearTimeout(timeout);
  }
}

const inspect = document.getElementById('inspect');
inspect.onclick = async () => {
  if (inspect.disabled) return;
  const stamp = document.getElementById('stamp');
  inspect.disabled = true;
  stamp.dataset.text='checking';
  stamp.textContent=messages[document.documentElement.lang].checking;
  const queue = [...document.querySelectorAll('.entry')];
  let failed=0;
  async function check() {
    while (queue.length) {
      const entry=queue.shift();
      const version=entry.querySelector('code');
      try {
        version.textContent=await publishedVersion(entry);
        entry.classList.remove('failed');
      } catch {
        failed++;
        version.textContent='—';
        entry.classList.add('failed');
      }
    }
  }
  await Promise.all(Array.from({length:4},check));
  delete stamp.dataset.text;
  const lang=document.documentElement.lang;
  stamp.textContent=failed ? '⚠ '+failed+' / '+document.querySelectorAll('.entry').length :
    '✓ '+new Date().toLocaleString(lang,{dateStyle:'short',timeStyle:'short'});
  inspect.disabled=false;
};
