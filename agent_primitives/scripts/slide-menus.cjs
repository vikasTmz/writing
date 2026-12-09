const fs = require('node:fs');
const path = require('node:path');

function slideTheme(value, label = 'Slide theme') {
  if (value === undefined) return 'website';
  if (!['website', 'dark', 'light'].includes(value)) throw Error(`${label} must be website, dark, or light.`);
  return value;
}

function slideMenus(layout, root) {
  return Object.entries(layout.embeds || {}).filter(([, embed]) => embed.type === 'slide-menu').map(([key, embed]) => {
    if (!/^[\w-]+$/.test(key)) throw Error(`Invalid slide-menu key: ${key}`);
    if (typeof embed.title !== 'string' || !embed.title.trim()) throw Error(`Slide menu ${key} needs a title.`);
    if (typeof embed.deck !== 'string' || !embed.deck.trim()) throw Error(`Slide menu ${key} needs a deck folder.`);
    const deck = path.resolve(root, embed.deck);
    if (!deck.startsWith(root + path.sep) || !fs.statSync(deck).isDirectory()) throw Error(`Deck must be a folder inside the project: ${embed.deck}`);
    if (!Array.isArray(embed.slides) || !embed.slides.length) throw Error(`Slide menu ${key} needs at least one slide.`);
    const defaultTheme = slideTheme(embed.theme, `Slide menu ${key}: theme`);
    const slideIds = new Set();
    const slides = embed.slides.map(item => {
      if (!Number.isInteger(item.slide) || item.slide < 1) throw Error(`Slide menu ${key}: slide must be a positive integer.`);
      if (typeof item.label !== 'string' || !item.label.trim()) throw Error(`Slide ${item.slide} in ${key} needs a button label.`);
      const id = item.id ?? (item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `slide-${item.slide}`);
      if (typeof id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || slideIds.has(id)) throw Error(`Slide menu ${key}: each slide needs a unique lowercase URL id (letters, digits, and hyphens).`);
      slideIds.add(id);
      const theme = slideTheme(item.theme === undefined ? defaultTheme : item.theme, `Slide ${item.slide}: theme`);
      if (item.syncVideos !== undefined && typeof item.syncVideos !== 'boolean') throw Error(`Slide ${item.slide}: syncVideos must be true or false.`);
      const hasSecondary = item.secondarySlide !== undefined && item.secondarySlide !== null;
      if (hasSecondary && (!Number.isInteger(item.secondarySlide) || item.secondarySlide < 1)) throw Error(`Slide ${item.slide}: secondarySlide must be a positive integer or null.`);
      if (item.secondarySyncVideos !== undefined && typeof item.secondarySyncVideos !== 'boolean') throw Error(`Slide ${item.slide}: secondarySyncVideos must be true or false.`);
      if (!hasSecondary && item.secondarySyncVideos !== undefined) throw Error(`Slide ${item.slide}: secondarySyncVideos requires secondarySlide.`);
      if (!hasSecondary && item.secondaryTheme !== undefined) throw Error(`Slide ${item.slide}: secondaryTheme requires secondarySlide.`);
      const secondary = hasSecondary ? {
        number: item.secondarySlide, label: `${item.label} (lower viewer)`,
        theme: slideTheme(item.secondaryTheme === undefined ? theme : item.secondaryTheme, `Slide ${item.slide}: secondaryTheme`),
        syncVideos: item.secondarySyncVideos === true,
        src: `slides/${key}-${item.secondarySlide}-secondary${item.secondarySyncVideos ? '-sync' : ''}.html`
      } : null;
      return { id, number: item.slide, label: item.label, theme, syncVideos: item.syncVideos === true, src: `slides/${key}-${item.slide}.html`, secondary };
    });
    const exports = new Map();
    for (const slide of slides.flatMap(slide => [slide, ...(slide.secondary ? [slide.secondary] : [])])) {
      const previous = exports.get(slide.src);
      if (previous && previous.syncVideos !== slide.syncVideos) throw Error(`Slide menu ${key}: slide ${slide.number} has conflicting syncVideos settings.`);
      exports.set(slide.src, slide);
    }
    return { key, title: embed.title, deck, slides, exports: [...exports.values()] };
  });
}

function canvas(html) {
  const match = /<section\b[^>]*\bdata-canvas="(\d+)x(\d+)"/i.exec(html);
  if (!match || Number(match[1]) <= 0 || Number(match[2]) <= 0) throw Error('Exported slide is missing valid canvas dimensions.');
  return { width: Number(match[1]), height: Number(match[2]) };
}

// Standalone slide embeds use the same export pipeline as menu slides.
// Existing src-only slide embeds remain valid and need no DeckWerk export.
function standaloneSlides(layout, root) {
  return Object.entries(layout.embeds || {}).filter(([, embed]) => embed.type === 'slide' && embed.deck !== undefined).map(([key, embed]) => {
    slideTheme(embed.theme, `Slide ${key}: theme`);
    if (typeof embed.deck !== 'string' || !embed.deck.trim()) throw Error(`Slide ${key} needs a deck folder.`);
    const deck = path.resolve(root, embed.deck);
    if (!deck.startsWith(root + path.sep) || !fs.statSync(deck).isDirectory()) throw Error(`Deck must be a folder inside the project: ${embed.deck}`);
    if (!Number.isInteger(embed.slide) || embed.slide < 1) throw Error(`Slide ${key}: slide must be a positive integer.`);
    if (typeof embed.title !== 'string' || !embed.title.trim()) throw Error(`Slide ${key} needs a title.`);
    if (typeof embed.src !== 'string' || !/^slides\/[\w-]+\.html$/.test(embed.src)) throw Error(`Slide ${key}: src must be an HTML file directly inside slides/.`);
    return { key, deck, exports: [{ number: embed.slide, label: embed.title, src: embed.src, syncVideos: false }] };
  });
}

function renderMenu(menu, root, escape, frameId) {
  const exportedSlide = slide => {
    const file = path.join(root, slide.src);
    if (!fs.existsSync(file)) throw Error(`Slide ${slide.number} (${slide.label}) has not been exported. Run npm run export:slide.`);
    return { ...slide, ...canvas(fs.readFileSync(file, 'utf8')) };
  };
  const slides = menu.slides.map(slide => ({ ...exportedSlide(slide), secondary: slide.secondary ? exportedSlide(slide.secondary) : null }));
  const first = slides[0];
  const hasSecondary = slides.some(slide => slide.secondary);
  const secondaryId = `${frameId}-secondary`;
  const title = slide => `${menu.title}: ${slide.label}`;
  const buttons = slides.map((slide, index) => {
    const secondary = slide.secondary ? ` data-secondary-src="${escape(slide.secondary.src)}" data-secondary-title="${escape(title(slide.secondary))}" data-secondary-ratio="${slide.secondary.width}/${slide.secondary.height}" data-secondary-theme="${slide.secondary.theme}"` : '';
    return `<button type="button" class="slide-menu-button" aria-pressed="${index === 0}" aria-controls="${frameId}${hasSecondary ? ` ${secondaryId}` : ''}" data-slide-id="${escape(slide.id)}" data-slide-src="${escape(slide.src)}" data-slide-title="${escape(title(slide))}" data-slide-ratio="${slide.width}/${slide.height}" data-slide-theme="${slide.theme}"${secondary}>${escape(slide.label)}</button>`;
  }).join('');
  const frameAttributes = slide => `class="slide-frame" title="${escape(title(slide))}" data-slide-theme="${slide.theme}" style="--ratio:${slide.width}/${slide.height}" loading="lazy" allow="autoplay; fullscreen" allowfullscreen`;
  const fallback = slide => `<iframe src="${escape(slide.src)}" ${frameAttributes(slide)}></iframe>`;
  return `<div class="slide-menu" data-slide-menu-key="${escape(menu.key)}"${hasSecondary ? ` data-secondary-frame="${secondaryId}"` : ''} role="group" aria-label="${escape(menu.title)}" hidden>${buttons}</div>
<div class="slide-viewers">
<iframe id="${frameId}" ${frameAttributes(first)} hidden></iframe>
${hasSecondary ? `<iframe id="${secondaryId}" class="slide-frame" title="${escape(menu.title)}: lower viewer" loading="lazy" allow="autoplay; fullscreen" allowfullscreen hidden></iframe>` : ''}
</div>
<noscript><div class="slide-viewers">${fallback(first)}${first.secondary ? fallback(first.secondary) : ''}</div><p>${slides.map(slide => `<a href="${escape(slide.src)}">${escape(slide.label)}</a>${slide.secondary ? ` (<a href="${escape(slide.secondary.src)}">lower slide</a>)` : ''}`).join(' · ')}</p></noscript>`;
}

module.exports = { slideMenus, standaloneSlides, canvas, renderMenu, slideTheme };
