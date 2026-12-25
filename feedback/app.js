'use strict';

(() => {
  const el = id => document.getElementById(id);
  const STORAGE_LANG = 'feedback.language';
  const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;
  const VERSION_RE = /^v\d{1,5}(?:\s*·\s*Beta)?$/i;

  const languageSelect = el('language');
  const appSelect = el('app');
  const versionBadge = el('versionBadge');
  const form = el('feedbackForm');
  const formCard = el('formCard');
  const successCard = el('successCard');
  const messageInput = el('message');
  const detailsInput = el('details');
  const websiteInput = el('website');
  const charCount = el('charCount');
  const statusBox = el('statusBox');
  const statusText = el('statusText');
  const copyDraftBtn = el('copyDraft');
  const submitBtn = el('submitBtn');
  const toastEl = el('toast');
  const writeAnotherBtn = el('writeAnother');
  const successRef = el('successRef');

  const params = new URLSearchParams(location.search);
  const urlAppRaw = (params.get('app') || '').trim().toLowerCase();
  const urlApp = SLUG_RE.test(urlAppRaw) ? urlAppRaw : '';
  const urlVersionRaw = (params.get('v') || '').trim();
  const urlVersion = VERSION_RE.test(urlVersionRaw) ? urlVersionRaw : '';

  let choice = matchLanguage(params.get('lang'));
  try { choice ||= matchLanguage(localStorage.getItem(STORAGE_LANG)); } catch {}

  let lastNonWishApp = urlApp || 'general';
  let currentLang = 'en';
  let toastTimer;

  function activeDict() {
    return messages[currentLang] || messages.en;
  }

  function showToast(text) {
    clearTimeout(toastTimer);
    toastEl.textContent = text;
    toastEl.classList.add('show');
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 1800);
  }

  function setStatus(key, tone = 'warn', { showCopy = false } = {}) {
    if (!key) {
      statusBox.hidden = true;
      statusText.textContent = '';
      copyDraftBtn.hidden = true;
      return;
    }
    const t = activeDict();
    statusBox.dataset.tone = tone;
    statusBox.dataset.key = key;
    statusText.textContent = t[key] || key;
    copyDraftBtn.hidden = !showCopy;
    statusBox.hidden = false;
  }

  function selectedType() {
    const checked = form.querySelector('input[name="type"]:checked');
    return checked ? checked.value : 'suggestion';
  }

  function populateAppOptions(preserveValue) {
    const t = activeDict();
    const list = Array.isArray(window.FEEDBACK_APPS) ? window.FEEDBACK_APPS : [];
    const selected = preserveValue ?? appSelect.value ?? (selectedType() === 'wish' ? 'new-idea' : (urlApp || 'general'));
    const frag = document.createDocumentFragment();

    const special = [
      { value: 'new-idea', label: t.optNewIdea },
      { value: 'web-apps', label: t.optWebApps },
      { value: 'general', label: t.optGeneral }
    ];
    for (const opt of special) {
      const node = new Option(opt.label, opt.value);
      frag.appendChild(node);
    }

    const seen = new Set(special.map(s => s.value));
    const sep = new Option('──────────', '__sep__');
    sep.disabled = true;
    frag.appendChild(sep);

    for (const item of list) {
      if (!item || !SLUG_RE.test(item.slug) || seen.has(item.slug)) continue;
      seen.add(item.slug);
      const localName = item[currentLang] || item.en || item.slug;
      const text = localName.toLowerCase() === item.slug
        ? item.slug
        : `${localName} (${item.slug})`;
      frag.appendChild(new Option(text, item.slug));
    }

    if (urlApp && !seen.has(urlApp)) {
      seen.add(urlApp);
      frag.appendChild(new Option(urlApp, urlApp));
    }

    appSelect.textContent = '';
    appSelect.appendChild(frag);
    appSelect.value = seen.has(selected) ? selected : (urlApp && seen.has(urlApp) ? urlApp : 'general');
  }

  function updateVersionBadge() {
    const show = Boolean(urlVersion && appSelect.value === urlApp && selectedType() !== 'wish');
    if (show) {
      versionBadge.textContent = urlVersion;
      versionBadge.hidden = false;
    } else {
      versionBadge.hidden = true;
    }
  }

  function updateCharCount() {
    charCount.textContent = `${messageInput.value.length} / 2000`;
  }

  function applyLanguage() {
    currentLang = choice || detectLanguage(navigator.languages, navigator.language);
    const t = activeDict();
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.pageTitle;
    languageSelect.options[0].textContent = t.auto;
    languageSelect.value = choice || 'auto';
    languageSelect.setAttribute('aria-label', t.language);
    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (t[key]) node.textContent = t[key];
    }
    for (const node of document.querySelectorAll('[data-aria-text]')) {
      const key = node.dataset.ariaText;
      if (t[key]) node.setAttribute('aria-label', t[key]);
    }
    messageInput.placeholder = t.messagePlaceholder;
    detailsInput.placeholder = t.detailsPlaceholder;
    detailsInput.setAttribute('aria-label', t.detailsPlaceholder);
    populateAppOptions(appSelect.value || undefined);
    updateVersionBadge();
    if (!statusBox.hidden && statusBox.dataset.key) {
      statusText.textContent = t[statusBox.dataset.key] || statusText.textContent;
    }
  }

  function initLanguageMenu() {
    languageSelect.add(new Option('', 'auto'));
    for (const [code, dict] of Object.entries(messages)) {
      languageSelect.add(new Option(dict.name, code));
    }
    languageSelect.onchange = () => {
      choice = matchLanguage(languageSelect.value);
      try {
        if (choice) localStorage.setItem(STORAGE_LANG, choice);
        else localStorage.removeItem(STORAGE_LANG);
      } catch {}
      applyLanguage();
    };
    window.addEventListener('languagechange', () => {
      if (!choice) applyLanguage();
    });
  }

  function syncTypeSelection() {
    const type = selectedType();
    if (type === 'wish') {
      if (appSelect.value && appSelect.value !== 'new-idea') {
        lastNonWishApp = appSelect.value;
      }
      appSelect.value = 'new-idea';
    } else if (appSelect.value === 'new-idea') {
      appSelect.value = lastNonWishApp && lastNonWishApp !== 'new-idea' ? lastNonWishApp : 'general';
    }
    updateVersionBadge();
  }

  function buildDraftSummary() {
    const parts = [
      `[${selectedType()}][${appSelect.value || 'general'}]`,
      urlVersion && appSelect.value === urlApp ? `(${urlVersion})` : '',
      messageInput.value.trim(),
      detailsInput.value.trim() ? `\n${detailsInput.value.trim()}` : ''
    ].filter(Boolean);
    return parts.join(' ').trim();
  }

  async function copyDraft() {
    const text = buildDraftSummary();
    if (!text) return;
    const t = activeDict();
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } catch {
      try { window.prompt(t.copyDraft, text); } catch {}
    }
  }

  function configuredEndpoint() {
    const raw = window.FEEDBACK_CONFIG && typeof window.FEEDBACK_CONFIG.endpoint === 'string'
      ? window.FEEDBACK_CONFIG.endpoint.trim()
      : '';
    if (!raw) return '';
    try {
      const parsed = new URL(raw);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
      return parsed.href;
    } catch {
      return '';
    }
  }

  function showSuccess(refNumber) {
    formCard.hidden = true;
    successCard.hidden = false;
    if (Number.isInteger(refNumber) && refNumber > 0) {
      successRef.textContent = `${activeDict().successRef}${refNumber}`;
      successRef.hidden = false;
    } else {
      successRef.hidden = true;
    }
    setStatus('');
  }

  form.addEventListener('change', event => {
    if (event.target && event.target.name === 'type') {
      syncTypeSelection();
    } else if (event.target === appSelect) {
      if (appSelect.value && appSelect.value !== 'new-idea') {
        lastNonWishApp = appSelect.value;
      }
      updateVersionBadge();
    }
  });

  messageInput.addEventListener('input', () => {
    updateCharCount();
    if (!statusBox.hidden && statusBox.dataset.key === 'errEmpty' && messageInput.value.trim().length >= 3) {
      setStatus('');
    }
  });

  messageInput.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      if (typeof form.requestSubmit === 'function') form.requestSubmit();
    }
  });

  copyDraftBtn.addEventListener('click', () => {
    copyDraft();
  });

  writeAnotherBtn.addEventListener('click', () => {
    messageInput.value = '';
    detailsInput.value = '';
    updateCharCount();
    successCard.hidden = true;
    formCard.hidden = false;
    setStatus('');
    messageInput.focus();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = messageInput.value.trim();
    if (message.length < 3) {
      setStatus('errEmpty', 'warn');
      messageInput.focus();
      return;
    }

    // Honeypot triggered: silently mimic success without hitting the backend.
    if (websiteInput.value.trim().length > 0) {
      showSuccess();
      return;
    }

    const endpoint = configuredEndpoint();
    if (!endpoint) {
      setStatus('errEndpoint', 'info', { showCopy: true });
      return;
    }

    if (navigator.onLine === false) {
      setStatus('errOffline', 'warn', { showCopy: true });
      return;
    }

    const t = activeDict();
    submitBtn.disabled = true;
    const submitLabel = submitBtn.querySelector('span');
    submitLabel.textContent = t.sending;
    setStatus('');

    const payload = {
      type: selectedType(),
      app: appSelect.value || (selectedType() === 'wish' ? 'new-idea' : 'general'),
      version: appSelect.value === urlApp ? urlVersion : '',
      lang: currentLang,
      message,
      details: detailsInput.value.trim(),
      website: ''
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        body: JSON.stringify(payload)
      });
      if (response.status === 429) {
        setStatus('errRateLimit', 'warn', { showCopy: true });
        return;
      }
      if (!response.ok) {
        setStatus('errSend', 'error', { showCopy: true });
        return;
      }
      const data = await response.json().catch(() => ({ ok: true }));
      if (!data || data.ok !== true) {
        setStatus('errSend', 'error', { showCopy: true });
        return;
      }
      showSuccess(data.id);
    } catch {
      setStatus(navigator.onLine === false ? 'errOffline' : 'errSend', 'warn', { showCopy: true });
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = activeDict().submit;
    }
  });

  window.addEventListener('error', () => {
    setStatus('errUnexpected', 'error', { showCopy: messageInput.value.trim().length > 0 });
  });
  window.addEventListener('unhandledrejection', () => {
    setStatus('errUnexpected', 'error', { showCopy: messageInput.value.trim().length > 0 });
  });

  initLanguageMenu();
  applyLanguage();
  if (urlApp) {
    appSelect.value = urlApp;
    lastNonWishApp = urlApp;
  }
  updateVersionBadge();
  updateCharCount();
})();
