import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');

test('dist/index.html exists and contains required PWA & mobile-native meta tags', () => {
  const indexPath = path.join(distDir, 'index.html');
  assert.ok(fs.existsSync(indexPath), 'dist/index.html must exist');
  const html = fs.readFileSync(indexPath, 'utf8');
  assert.match(html, /viewport-fit=cover/, 'must include viewport-fit=cover');
  assert.doesNotMatch(html, /user-scalable=no|maximum-scale=1/, 'must never disable user zoom');
  assert.match(html, /manifest\.webmanifest/, 'must link manifest.webmanifest');
  assert.doesNotMatch(html, /src="\/assets\//, 'must not emit root-absolute /assets/ links');
});

test('dist/manifest.webmanifest is valid JSON with icons and standalone display', () => {
  const manifestPath = path.join(distDir, 'manifest.webmanifest');
  assert.ok(fs.existsSync(manifestPath), 'dist/manifest.webmanifest must exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    const resolved = path.join(distDir, icon.src.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(resolved), `manifest icon must exist: ${icon.src}`);
  }
});

test('dist/sw.js exists and registers offline cache lifecycle', () => {
  const swPath = path.join(distDir, 'sw.js');
  assert.ok(fs.existsSync(swPath), 'dist/sw.js must exist');
  const sw = fs.readFileSync(swPath, 'utf8');
  assert.match(sw, /caches\.open/);
  assert.match(sw, /addEventListener\('fetch'/);
});
