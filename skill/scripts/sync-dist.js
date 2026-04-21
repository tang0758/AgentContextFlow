import fs from 'fs';
import path from 'path';

const srcDir = path.resolve('dist');
const destDir = path.resolve('skill/dist');

console.log(`Syncing ${srcDir} to ${destDir}...`);

if (fs.existsSync(destDir)) {
  fs.rmSync(destDir, { recursive: true, force: true });
}

// Copy compiled JS from dist
fs.cpSync(srcDir, destDir, { recursive: true });

// We no longer copy src/connectors because it is now inlined in the bundle.
// skill/dist/connectors is no longer needed.

console.log('Sync complete.');
