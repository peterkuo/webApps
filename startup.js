// The template preserves script order for both online and offline builds.
(async () => {
  const start = directoryStart;
  const sources = document.getElementById('directoryScripts').content.querySelectorAll('script');
  const ready = await start.ready;
  if (ready) {
    window.messages = start.labels;
    window.matchLanguage = start.match;
    window.detectLanguage = start.detect;
  } else {
    // Use the complete dictionary on a missing pack or an older installed cache.
    start.load = null;
  }
  const paths = Array.from(sources, tag => tag.getAttribute('src'));
  if (!ready) paths.unshift('./locales.js');
  for (const path of paths) {
    const script = document.createElement('script');
    script.async = false;
    script.src = path;
    if (['./app.js','./locales.js','./version.js','./directory-view.js','./home-names.js'].includes(path)) script.onerror = start.fallback;
    document.head.append(script);
  }
})();
