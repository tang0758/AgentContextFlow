#!/usr/bin/env node

/**
 * Helper script to backup a session using the CXF tool.
 * Usage: node backup-session.cjs -i <input-file> -o <output-file>.md
 */

const { spawnSync } = require('child_process');
const path = require('path');

const args = process.argv.slice(2);
const projectRoot = path.resolve(__dirname, '../../');
const indexPath = path.join(projectRoot, 'dist', 'index.js');

if (args.length === 0) {
  console.log('Usage: node backup-session.cjs -i <input-file> -o <output-file>.md');
  process.exit(1);
}

const result = spawnSync('node', [indexPath, 'backup', ...args], {
  stdio: 'inherit',
  shell: true
});

process.exit(result.status ?? 0);
