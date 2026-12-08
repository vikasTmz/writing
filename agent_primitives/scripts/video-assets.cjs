// Web-only derivatives. DeckWerk's source media is never modified.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const recipe = { version: 2, codec: 'libvpx-vp9', desktop: { edge: 1280, crf: 30 }, mobile: { edge: 720, crf: 33 } };
const urlPath = value => value.split(path.sep).map(encodeURIComponent).join('/');

function run(command, args) {
  const result = spawnSync(command, args, { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  if (result.error) throw Error(`${command} is required for video export. Install FFmpeg (brew install ffmpeg). ${result.error.message}`);
  if (result.status !== 0) throw Error(`${command} failed: ${result.stderr.trim()}`);
  return result.stdout;
}
function probe(file) {
  return JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]));
}
function optimizeVideos(html, deck, root) {
  return html.replace(/<video\b[^>]*>/gi, tag => {
    const match = /\ssrc="([^"]+)"/i.exec(tag);
    if (!match) return tag;
    const sourceURL = match[1].replace(/&amp;/g, '&');
    if (/^(?:[a-z]+:|\/\/)/i.test(sourceURL)) throw Error(`Video optimization requires a local deck asset: ${sourceURL}`);
    const source = fs.realpathSync(path.resolve(deck, decodeURIComponent(sourceURL)));
    if (!source.startsWith(fs.realpathSync(deck) + path.sep)) throw Error(`Video must be inside the deck: ${sourceURL}`);
    const hash = crypto.createHash('sha256').update(fs.readFileSync(source)).update(JSON.stringify(recipe)).digest('hex').slice(0, 20);
    const folder = path.join(root, 'assets/media');
    fs.mkdirSync(folder, { recursive: true });
    const metadataFile = path.join(folder, `${hash}.json`);
    let metadata;
    try { metadata = JSON.parse(fs.readFileSync(metadataFile, 'utf8')); } catch {}
    if (!metadata || !['desktop', 'mobile'].every(key => fs.existsSync(path.join(folder, metadata.profiles[key].file)))) {
      const info = probe(source);
      const video = info.streams.find(stream => stream.codec_type === 'video');
      if (!video) throw Error(`No video stream: ${sourceURL}`);
      const originalBytes = fs.statSync(source).size;
      metadata = { source: path.relative(root, source), originalBytes, recipe, profiles: {} };
      for (const profile of ['desktop', 'mobile']) {
        const { edge, crf } = recipe[profile];
        const ratio = Math.min(1, edge / Math.max(video.width, video.height));
        const width = Math.max(2, Math.floor(video.width * ratio / 2) * 2);
        const height = Math.max(2, Math.floor(video.height * ratio / 2) * 2);
        const file = `${hash}-${profile}.webm`;
        const output = path.join(folder, file);
        const temporary = `${output}.${process.pid}.tmp.webm`;
        const alpha = Object.entries(video.tags || {}).some(([key, value]) => key.toLowerCase() === 'alpha_mode' && String(value) === '1');
        console.log(`  Optimizing ${path.basename(source)} (${profile}, ${width}×${height})…`);
        try {
          run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
            ...(alpha ? ['-c:v', video.codec_name === 'vp8' ? 'libvpx' : 'libvpx-vp9'] : []),
            '-i', source, '-map', '0:v:0', '-an', '-vf', `scale=${width}:${height}:flags=lanczos`,
            '-c:v', recipe.codec, '-crf', String(crf), '-b:v', '0', '-deadline', 'good', '-cpu-used', '4',
            '-row-mt', '1', '-threads', '4', '-pix_fmt', alpha ? 'yuva420p' : 'yuv420p', temporary]);
          let retainedOriginal = false;
          // Do not grow already-efficient sources. Only copy when format/audio also match.
          if (fs.statSync(temporary).size >= originalBytes && /\.webm$/i.test(source) && !info.streams.some(s => s.codec_type === 'audio')) {
            fs.copyFileSync(source, temporary);
            retainedOriginal = true;
          }
          const encoded = probe(temporary);
          const stream = encoded.streams.find(s => s.codec_type === 'video');
          if (Math.abs(Number(encoded.format.duration) - Number(info.format.duration)) > 0.12) throw Error(`Encoding changed the duration of ${sourceURL}.`);
          fs.renameSync(temporary, output);
          metadata.profiles[profile] = { file, bytes: fs.statSync(output).size, width: stream.width, height: stream.height, duration: Number(encoded.format.duration), retainedOriginal };
        } finally { if (fs.existsSync(temporary)) fs.unlinkSync(temporary); }
      }
      fs.writeFileSync(metadataFile, JSON.stringify(metadata, null, 2) + '\n');
    }
    const attributes = ['desktop', 'mobile'].map(profile => `data-src-${profile}="${urlPath(path.relative(deck, path.join(folder, metadata.profiles[profile].file)))}"`).join(' ');
    return tag.replace(/\ssrc="[^"]*"/i, ` ${attributes}`).replace(/\sautoplay(?:="[^"]*")?/gi, '').replace(/\spreload="[^"]*"/gi, '').replace(/>$/, ' preload="none">');
  });
}
module.exports = { optimizeVideos, probe, recipe };
