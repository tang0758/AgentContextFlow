#!/usr/bin/env node

/**
 * Helper script to backup a session using the CXF tool.
 * Usage: node backup-session.cjs -i <input-file> -o <output-file>.md
 */

const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2);
const projectRoot = path.resolve(__dirname, '../../');
const indexPath = path.join(projectRoot, 'dist', 'index.js');

if (!fs.existsSync(indexPath)) {
  console.error(`Error: Compiled index file not found at ${indexPath}`);
  console.error('Please run "npm run build" first to compile the project.');
  process.exit(1);
}

if (args.length < 4) {
  console.error('Error: Missing required arguments.');
  console.log('Usage: node backup-session.cjs -i <input-file> -o <output-file>.md');
  process.exit(1);
}

const result = spawnSync('node', [indexPath, 'backup', ...args], {
  stdio: 'inherit',
  shell: false
});

process.exit(result.status ?? 0);
