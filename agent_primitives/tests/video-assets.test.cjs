const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { optimizeVideos, probe } = require('../scripts/video-assets.cjs');

test('web exports preserve alpha and duration, defer sources, cache copies, and leave originals untouched', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'slide-video-'));
  try {
    const deck = path.join(root, 'deck');
    fs.mkdirSync(deck);
    const pixels = Buffer.alloc(96 * 64 * 4 * 8);
    for (let i = 0; i < pixels.length; i += 4) {
      pixels[i] = i * 73 % 251; pixels[i + 1] = i * 17 % 253; pixels[i + 2] = i * 53 % 255;
      pixels[i + 3] = (i / 4 % 96) < 48 ? 0 : 255;
    }
    const raw = path.join(root, 'input.rgba');
    fs.writeFileSync(raw, pixels);
    const source = path.join(deck, 'alpha.webm');
    const encoded = spawnSync('ffmpeg', ['-v', 'error', '-f', 'rawvideo', '-pixel_format', 'rgba', '-video_size', '96x64', '-framerate', '8', '-i', raw, '-c:v', 'libvpx-vp9', '-lossless', '1', '-pix_fmt', 'yuva420p', source]);
    assert.equal(encoded.status, 0, encoded.stderr?.toString() || 'FFmpeg is required');
    const original = fs.readFileSync(source);
    const html = '<video src="alpha.webm" autoplay loop muted data-sync-group="pair"></video>';
    const output = optimizeVideos(html, deck, root);
    assert(!/\ssrc=|\sautoplay/.test(output));
    assert(output.includes('preload="none"') && output.includes('data-sync-group="pair"'));
    const desktop = path.resolve(deck, /data-src-desktop="([^"]+)"/.exec(output)[1]);
    const manifest = fs.readdirSync(path.join(root, 'assets/media')).find(file => file.endsWith('.json'));
    assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'assets/media', manifest))).profiles.desktop.retainedOriginal, false);
    const info = probe(desktop);
    assert(Math.abs(Number(info.format.duration) - 1) < 0.02);
    const alpha = spawnSync('ffmpeg', ['-v', 'error', '-c:v', 'libvpx-vp9', '-i', desktop, '-frames:v', '1', '-vf', 'alphaextract', '-pix_fmt', 'gray', '-f', 'rawvideo', 'pipe:1']);
    assert.equal(alpha.status, 0, alpha.stderr.toString());
    assert.equal(Math.min(...alpha.stdout), 0, 'Transparent pixels survive transcoding');
    assert.equal(Math.max(...alpha.stdout), 255);
    const modified = fs.statSync(desktop).mtimeMs;
    assert.equal(optimizeVideos(html, deck, root), output);
    assert.equal(fs.statSync(desktop).mtimeMs, modified, 'Cached files are not re-encoded');
    assert.deepEqual(fs.readFileSync(source), original);
    assert.throws(() => optimizeVideos('<video src="../input.rgba">', deck, root), /inside the deck/);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
