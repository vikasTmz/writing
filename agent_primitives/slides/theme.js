// Website-only theme adaptation. Original deck files and media stay untouched.
((root, factory) => {
  const colors = factory();
  if (typeof module === 'object' && module.exports) module.exports = colors;
  else colors.mount(root);
})(typeof window === 'undefined' ? null : window, () => {
  const palettes = {
    light: { background: '#faf9f6', text: '#252523', muted: '#77756f', line: '#dddbd5', surface: '#eeece6' },
    dark: { background: '#191a1b', text: '#e8e6e1', muted: '#aaa8a2', line: '#3a3b3b', surface: '#262829' }
  };
  const validTheme = value => value === 'light' || value === 'dark';
  function parse(value) {
    if (typeof value !== 'string') return null;
    const hex = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.exec(value.trim());
    if (hex) {
      const expanded = hex[1].length < 5 ? [...hex[1]].map(c => c + c).join('') : hex[1];
      return [0, 2, 4].map(i => parseInt(expanded.slice(i, i + 2), 16)).concat(expanded.length === 8 ? parseInt(expanded.slice(6), 16) / 255 : 1);
    }
    const rgb = /^rgba?\(([^)]+)\)$/i.exec(value.trim());
    if (!rgb) return null;
    const parts = rgb[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3 || parts.length > 4) return null;
    const values = parts.map((v, i) => parseFloat(v) * (v.endsWith('%') ? (i < 3 ? 2.55 : .01) : 1));
    if (values.some(v => !Number.isFinite(v))) return null;
    return values.slice(0, 3).map(v => Math.max(0, Math.min(255, v))).concat(Math.max(0, Math.min(1, values[3] ?? 1)));
  }
  const neutral = color => Math.max(...color.slice(0, 3)) - Math.min(...color.slice(0, 3)) <= 32;
  const brightness = color => (color[0] * .2126 + color[1] * .7152 + color[2] * .0722) / 255;
  function luminance(color) {
    return color.slice(0, 3).reduce((sum, n, i) => {
      const v = n / 255;
      return sum + (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4) * [.2126, .7152, .0722][i];
    }, 0);
  }
  function contrast(a, b) {
    const [x, y] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (x + .05) / (y + .05);
  }
  const css = color => `rgba(${color.slice(0, 3).map(Math.round).join(', ')}, ${color[3]})`;
  function readable(color, background) {
    if (contrast(color, background) >= 4.5) return color;
    const endpoint = luminance(background) > .4 ? 0 : 255;
    for (let amount = .05; amount <= 1.001; amount += .05) {
      const candidate = color.slice(0, 3).map(c => c + (endpoint - c) * amount).concat(color[3]);
      if (contrast(candidate, background) >= 4.5) return candidate;
    }
    return [endpoint, endpoint, endpoint, color[3]];
  }
  function mapColor(value, role, sourceDark, palette) {
    const original = parse(value);
    if (!original || original[3] === 0) return null;
    const background = parse(palette.background);
    if (!neutral(original)) return role === 'text' ? css(readable(original, background)) : null;
    const strength = sourceDark ? brightness(original) : 1 - brightness(original);
    let target;
    if (role === 'background') target = strength < .2 ? palette.background : palette.surface;
    else if (role === 'fill' && strength < .2) target = palette.background;
    else target = strength >= .75 ? palette.text : role === 'text' ? palette.muted : palette.line;
    let mapped = parse(target);
    if (role === 'text') mapped = readable(mapped, background);
    mapped[3] = original[3];
    return css(mapped);
  }
  function mount(win) {
    const doc = win.document, slide = doc.querySelector('section.slide');
    if (!slide) return;
    const source = parse(win.getComputedStyle(slide).backgroundColor);
    const sourceDark = source ? brightness(source) < .5 : true;
    const entries = [];
    // Snapshot authored colors once, before applying any theme. Repeated
    // toggles always derive from this baseline, avoiding cumulative drift.
    for (const node of [slide, ...slide.querySelectorAll('*')]) {
      if (node.closest('img, video, iframe, script, style, defs')) continue;
      const computed = win.getComputedStyle(node);
      const text = !!node.closest('.element-text, [data-element="text"], .code-body, pre, text');
      const properties = [['background-color', 'background']];
      if (text || node === slide) properties.push(['color', 'text']);
      if (node.namespaceURI === 'http://www.w3.org/2000/svg') properties.push(['fill', text ? 'text' : 'fill'], ['stroke', text ? 'text' : 'stroke']);
      for (const side of ['top', 'right', 'bottom', 'left']) {
        if (parseFloat(computed.getPropertyValue(`border-${side}-width`)) > 0) properties.push([`border-${side}-color`, 'stroke']);
      }
      for (const [property, role] of properties) {
        const value = computed.getPropertyValue(property);
        if (parse(value)?.[3] > 0) entries.push({ node, property, role, value });
      }
    }
    const logos = [...slide.querySelectorAll('img[data-theme-monochrome]')].map(node => ({ node, filter: node.style.filter }));
    function apply(theme, supplied = {}) {
      if (!validTheme(theme)) return;
      if (!supplied || typeof supplied !== 'object') supplied = {};
      const palette = { ...palettes[theme] };
      for (const key of Object.keys(palette)) if (parse(supplied[key])) palette[key] = supplied[key];
      for (const { node, property, role, value } of entries) {
        const mapped = mapColor(value, role, sourceDark, palette);
        if (mapped) node.style.setProperty(property, mapped, 'important');
      }
      slide.style.setProperty('background-color', palette.background, 'important');
      slide.style.setProperty('color', palette.text, 'important');
      doc.documentElement.style.colorScheme = theme;
      doc.documentElement.dataset.theme = theme;
      doc.documentElement.style.backgroundColor = palette.background;
      doc.body.style.backgroundColor = palette.background;
      for (const { node, filter } of logos) node.style.filter = `${filter && filter !== 'none' ? filter + ' ' : ''}brightness(0)${theme === 'dark' ? ' invert(1)' : ''}`;
    }
    const preference = win.matchMedia('(prefers-color-scheme: dark)');
    let saved;
    try { saved = win.localStorage.getItem('shape-editing-theme'); } catch {}
    apply(validTheme(saved) ? saved : preference.matches ? 'dark' : 'light');
    win.addEventListener('message', event => {
      if (win.parent === win || event.source !== win.parent || event.data?.source !== 'article-slide-theme' || event.data.type !== 'set-theme') return;
      apply(event.data.theme, event.data.palette);
    });
    if (win.parent !== win) {
      // file:// uses an opaque origin; only the known parent is addressed.
      win.parent.postMessage({ source: 'article-slide-theme', type: 'request-theme' }, win.location.protocol === 'file:' ? '*' : win.location.origin);
    } else preference.addEventListener('change', () => { if (!validTheme(saved)) apply(preference.matches ? 'dark' : 'light'); });
  }
  return { parse, neutral, contrast, mapColor, palettes, mount };
});
