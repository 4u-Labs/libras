const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assets = require('../scripts/image-correction-assets.json').entries;
const root = path.join(__dirname, '..');

test('46 reviewed replacements retain the selected WebP content and manifest sizes', () => {
  const manifest = require('../assets/signs-2d/manifest.json');
  assert.equal(Object.keys(assets).length, 46);
  for (const [id, asset] of Object.entries(assets)) {
    const bytes = fs.readFileSync(path.join(root, 'assets/signs-2d', asset.file));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), asset.sha256, id);
    assert.equal(bytes.length, manifest[id].bytes, id);
    assert.equal(asset.visualInspection, 'reviewed', id);
    assert.equal(asset.linguisticCertification, false, id);
    assert.deepEqual(asset.dimensions, [1024, 1024], id);
  }
  assert.equal(assets.FRANCA.sha256, assets.FRANCES.sha256);
  assert.equal(assets.AYRTON_SENNA, undefined);
});

test('asset URLs and the service worker share the new cache version', () => {
  for (const file of ['app.js', 'sign-renderer.js']) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    assert.match(text, /webp\?v=42/);
    assert.doesNotMatch(text, /webp\?v=41/);
  }
  assert.match(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), /librasfacil-4ulabs-v\d+/);
});
