const fs = require('node:fs');
const path = require('node:path');
const { canvas } = require('./slide-menus.cjs');

// Crops are in the original DeckWerk canvas coordinates, not browser pixels.
function slideViewport(embed, root) {
  let { width, height } = embed;
  let src = embed.src;
  if (embed.crop !== undefined || width === undefined || height === undefined) {
    const native = canvas(fs.readFileSync(path.join(root, src), 'utf8'));
    if (embed.crop !== undefined) {
      const crop = embed.crop;
      if (!crop || typeof crop !== 'object' || Array.isArray(crop)
          || !['x', 'y', 'width', 'height'].every(key => Number.isFinite(crop[key]))
          || crop.x < 0 || crop.y < 0 || crop.width <= 0 || crop.height <= 0
          || crop.x + crop.width > native.width || crop.y + crop.height > native.height) {
        throw Error(`Slide ${embed.src}: crop needs nonnegative x/y and positive width/height inside the ${native.width}×${native.height} canvas.`);
      }
      ({ width, height } = crop);
      src += `?crop=${[crop.x, crop.y, width, height].join(',')}`;
    } else {
      width ??= native.width;
      height ??= native.height;
    }
  }
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) throw Error(`Slide ${embed.src} needs positive width and height.`);
  return { src, width, height };
}
module.exports = { slideViewport };
