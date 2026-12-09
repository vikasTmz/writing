// Load only visible viewers, and reveal a slide only after its media is ready.
(() => {
  const viewers = new Map();
  let sequence = 0;
  const notify = state => state.frame.contentWindow?.postMessage({
    source: 'article-slide-viewer', type: 'visibility', token: state.token,
    visible: state.visible && !document.hidden
  }, '*');
  const status = (state, value) => {
    clearTimeout(state.timer);
    state.box.dataset.state = value;
    const ready = value === 'ready';
    state.frame.style.visibility = ready ? 'visible' : 'hidden';
    state.frame.tabIndex = ready ? 0 : -1;
    state.frame.setAttribute('aria-hidden', String(!ready));
    state.box.setAttribute('aria-busy', String(value === 'loading'));
    state.overlay.hidden = ready;
    state.message.textContent = value === 'error' ? 'This slide could not finish loading.' : 'Loading slide…';
    state.retry.hidden = value !== 'error';
    if (value === 'loading' && state.visible && state.loaded && !document.hidden) {
      state.timer = setTimeout(() => status(state, 'error'), 45000);
    }
  };
  const start = state => {
    if (!state.src || state.loaded || !state.visible || document.hidden) return;
    state.loaded = true;
    state.token = `${Date.now()}-${++sequence}`;
    const url = new URL(state.src, document.baseURI);
    url.searchParams.set('__viewer', state.token);
    // IntersectionObserver already decides when to fetch; don't defer it a second time.
    state.frame.loading = 'eager';
    state.frame.src = url.href;
    status(state, 'loading');
  };
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const state = [...viewers.values()].find(item => item.box === entry.target);
      state.visible = entry.isIntersecting && entry.intersectionRatio > 0;
      start(state);
      notify(state);
      if (state.box.dataset.state === 'loading') status(state, 'loading');
    });
  }, { threshold: 0 }) : null;
  const get = frame => {
    if (viewers.has(frame)) return viewers.get(frame);
    const box = document.createElement('div');
    box.className = 'slide-viewer';
    box.dataset.slideTheme = frame.dataset.slideTheme || 'website';
    frame.before(box);
    box.append(frame);
    const overlay = document.createElement('div');
    overlay.className = 'slide-loading';
    const spinner = document.createElement('span');
    spinner.className = 'slide-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    const message = document.createElement('span');
    message.setAttribute('role', 'status');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'slide-menu-button';
    retry.textContent = 'Retry';
    overlay.append(spinner, message, retry);
    box.append(overlay);
    const state = { frame, box, overlay, message, retry, visible: !observer, loaded: false };
    viewers.set(frame, state);
    retry.addEventListener('click', () => {
      state.loaded = false;
      frame.src = 'about:blank';
      start(state);
    });
    frame.addEventListener('load', () => notify(state));
    observer?.observe(box);
    return state;
  };
  window.articleSlides = {
    setSource(frame, src) {
      const state = get(frame);
      state.box.hidden = false;
      frame.hidden = false;
      if (state.src === src) return;
      if (state.loaded) frame.src = 'about:blank';
      state.src = src;
      state.token = null;
      state.loaded = false;
      status(state, 'loading');
      start(state);
    },
    unload(frame) {
      const state = viewers.get(frame);
      if (!state) { frame.hidden = true; return; }
      clearTimeout(state.timer);
      state.src = null;
      state.token = null;
      state.loaded = false;
      frame.src = 'about:blank';
      frame.hidden = true;
      state.box.hidden = true;
    }
  };
  window.addEventListener('message', event => {
    if (event.data?.source !== 'article-slide-media') return;
    const state = [...viewers.values()].find(item => item.loaded && item.frame.contentWindow === event.source && item.token === event.data.token);
    if (!state) return;
    if (event.data.type === 'hello') notify(state);
    else if (['ready', 'loading', 'error'].includes(event.data.type)) status(state, event.data.type);
  });
  document.addEventListener('visibilitychange', () => viewers.forEach(state => {
    start(state);
    notify(state);
    if (state.box.dataset.state === 'loading') status(state, 'loading');
  }));
  document.querySelectorAll('iframe[data-slide-src]').forEach(frame => window.articleSlides.setSource(frame, frame.dataset.slideSrc));
})();
