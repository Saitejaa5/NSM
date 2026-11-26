/**
 * watch-media.js
 * Watches public/media/ folders and regenerates the media manifest when files change.
 * Intended for local development only.
 *
 * Usage:
 *   node scripts/watch-media.js
 *
 * Run this in a separate terminal alongside `npm run dev`.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const mediaRoot = path.join(root, 'public', 'media');

const watchFolders = [
  path.join(mediaRoot, 'photos', 'food'),
  path.join(mediaRoot, 'photos', 'restaurant'),
  path.join(mediaRoot, 'photos', 'preparation'),
  path.join(mediaRoot, 'photos', 'special'),
  path.join(mediaRoot, 'videos', 'food'),
  path.join(mediaRoot, 'videos', 'preparation'),
  path.join(mediaRoot, 'videos', 'restaurant'),
];

function regenerate() {
  try {
    execSync('node scripts/generate-media-manifest.cjs', {
      cwd: root,
      stdio: 'inherit',
    });
    console.log('[media-watcher] Manifest regenerated');
  } catch (err) {
    console.error('[media-watcher] Error regenerating manifest:', err.message);
  }
}

// Ensure folders exist (create them so fs.watch has something to attach to)
for (const folder of watchFolders) {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
}

console.log('[media-watcher] Watching media folders for changes...');

for (const folder of watchFolders) {
  fs.watch(folder, { recursive: false }, (eventType) => {
    if (eventType === 'rename' || eventType === 'change') {
      console.log(`[media-watcher] Change detected in ${folder}`);
      regenerate();
    }
  });
}

// Keep process alive
process.stdin.resume();
