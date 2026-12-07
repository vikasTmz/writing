const fs = require('node:fs');
const path = require('node:path');
const { parse, neutral } = require('../slides/theme.js');

// Only mark demonstrably monochrome SVG artwork. Never filter photos,
// raster diagrams, multicolor vectors, or videos to emulate a light theme.
function monochromeSVG(source) {
  if (/<(?:style|image|linearGradient|radialGradient|pattern|filter)\b/i.test(source)) return false;
  const colors = [];
  const tags = source.match(/<(?:svg|g|path|rect|circle|ellipse|polygon|polyline|line|text)\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const paints = [...tag.matchAll(/\b(?:fill|stroke)\s*=\s*["']([^"']+)["']/gi)].map(match => match[1]);
    for (const style of tag.matchAll(/\bstyle\s*=\s*["']([^"']+)["']/gi)) {
      paints.push(...[...style[1].matchAll(/(?:^|;)\s*(?:fill|stroke)\s*:\s*([^;]+)/gi)].map(match => match[1].trim()));
    }
    for (const paint of paints) {
      if (paint === 'none') continue;
      const color = parse(({ white: '#ffffff', black: '#000000' })[paint] || paint);
      if (!color || !neutral(color)) return false;
      if (color[3] > 0) colors.push(color);
    }
  }
  return colors.length > 0 && colors.every(color => color.slice(0, 3).every((channel, i) => Math.abs(channel - colors[0][i]) <= 20));
}

function markMonochromeImages(html, deck) {
  return html.replace(/<img\b[^>]*>/gi, tag => {
    const src = /\bsrc="([^"]+)"/i.exec(tag)?.[1];
    if (!src || !/\.svg$/i.test(src) || /data-theme-monochrome/.test(tag)) return tag;
    const file = path.resolve(deck, src);
    if (!file.startsWith(path.resolve(deck) + path.sep) || !fs.existsSync(file)) return tag;
    return monochromeSVG(fs.readFileSync(file, 'utf8')) ? tag.replace(/<img\b/i, '<img data-theme-monochrome="true"') : tag;
  });
}
module.exports = { monochromeSVG, markMonochromeImages };
