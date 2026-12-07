(() => {
  const root = document.documentElement;
  const preference = matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('shape-editing-theme'); } catch {}
  const configured = root.dataset.defaultTheme;
  const sendTheme = target => {
    if (!target) return;
    const computed = getComputedStyle(root);
    const palette = Object.fromEntries(Object.entries({ background: '--bg', text: '--text', muted: '--muted', line: '--line', surface: '--code' })
      .map(([key, variable]) => [key, computed.getPropertyValue(variable).trim()]));
    target.postMessage({ source: 'article-slide-theme', type: 'set-theme', theme: root.dataset.theme, palette }, location.protocol === 'file:' ? '*' : location.origin);
  };
  // Check the source window rather than trusting messages from arbitrary
  // iframes. This also works when the website is opened from a local file.
  window.addEventListener('message', event => {
    if (event.data?.source !== 'article-slide-theme' || event.data.type !== 'request-theme') return;
    const frame = [...document.querySelectorAll('iframe.slide-frame')].find(frame => frame.contentWindow === event.source);
    if (frame) sendTheme(frame.contentWindow);
  });
  document.addEventListener('load', event => {
    if (event.target.matches?.('iframe.slide-frame')) sendTheme(event.target.contentWindow);
  }, true);
  const initial = ['light', 'dark'].includes(saved) ? saved : configured === 'system' ? (preference.matches ? 'dark' : 'light') : configured;
  const apply = (theme) => {
    root.dataset.theme = theme;
    document.querySelectorAll('iframe.slide-frame').forEach(frame => sendTheme(frame.contentWindow));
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
    document.querySelector('.theme-toggle').addEventListener('click', () => {
      saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(saved);
      try { localStorage.setItem('shape-editing-theme', saved); } catch {}
    });
  });
  preference.addEventListener('change', () => {
    if (!saved && configured === 'system') apply(preference.matches ? 'dark' : 'light');
  });
})();
