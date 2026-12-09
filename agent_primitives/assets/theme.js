(() => {
  const root = document.documentElement;
  const preference = matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('shape-editing-theme'); } catch {}
  const configured = root.dataset.defaultTheme;
  const locked = root.dataset.themeToggle === 'false';
  const sendTheme = frame => {
    const target = frame.contentWindow;
    if (!target) return;
    const mode = frame.dataset?.slideTheme || 'website';
    const fixed = mode === 'dark' || mode === 'light';
    const computed = getComputedStyle(root);
    const palette = fixed ? {} : Object.fromEntries(Object.entries({ background: '--bg', text: '--text', muted: '--muted', line: '--line', surface: '--code' })
      .map(([key, variable]) => [key, computed.getPropertyValue(variable).trim()]));
    target.postMessage({ source: 'article-slide-theme', type: 'set-theme', theme: fixed ? mode : root.dataset.theme, palette }, location.protocol === 'file:' ? '*' : location.origin);
  };
  // Menus may reuse a lower iframe while changing its theme independently.
  window.articleSlideTheme = {
    setTheme(frame, theme = 'website') {
      frame.dataset.slideTheme = theme;
      const viewer = frame.closest('.slide-viewer');
      if (viewer) viewer.dataset.slideTheme = theme;
      sendTheme(frame);
    }
  };
  // Check the source window rather than trusting messages from arbitrary
  // iframes. This also works when the website is opened from a local file.
  window.addEventListener('message', event => {
    if (event.data?.source !== 'article-slide-theme' || event.data.type !== 'request-theme') return;
    const frame = [...document.querySelectorAll('iframe.slide-frame')].find(frame => frame.contentWindow === event.source);
    if (frame) sendTheme(frame);
  });
  document.addEventListener('load', event => {
    if (event.target.matches?.('iframe.slide-frame')) sendTheme(event.target);
  }, true);
  const initial = locked ? configured : ['light', 'dark'].includes(saved) ? saved : configured === 'system' ? (preference.matches ? 'dark' : 'light') : configured;
  const apply = (theme) => {
    if (locked) theme = configured;
    root.dataset.theme = theme;
    document.querySelectorAll('iframe.slide-frame').forEach(sendTheme);
    const button = document.querySelector('.theme-toggle');
    if (button) {
      const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  };
  apply(initial);
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    if (locked) return;
    document.querySelector('.theme-toggle')?.addEventListener('click', () => {
      saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(saved);
      try { localStorage.setItem('shape-editing-theme', saved); } catch {}
    });
  });
  preference.addEventListener('change', () => {
    if (!locked && !saved && configured === 'system') apply(preference.matches ? 'dark' : 'light');
  });
})();
