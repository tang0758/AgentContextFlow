import fs from 'fs';
import path from 'path';

const srcDir = path.resolve('dist');
const destDir = path.resolve('skill/dist');
const connectorsSrc = path.resolve('src/connectors');
const connectorsDest = path.resolve('skill/dist/connectors');

console.log(`Syncing ${srcDir} to ${destDir}...`);

if (fs.existsSync(destDir)) {
  fs.rmSync(destDir, { recursive: true, force: true });
}

// Copy compiled JS from dist
fs.cpSync(srcDir, destDir, { recursive: true });

// Ensure connectors directory exists and copy browser-scraper.js
if (fs.existsSync(connectorsSrc)) {
    console.log(`Copying connectors from ${connectorsSrc} to ${connectorsDest}...`);
    if (!fs.existsSync(connectorsDest)) {
        fs.mkdirSync(connectorsDest, { recursive: true });
    }
    fs.cpSync(connectorsSrc, connectorsDest, { recursive: true });
}

console.log('Sync complete.');
