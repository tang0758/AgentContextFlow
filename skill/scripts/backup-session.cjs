#!/usr/bin/env node

/**
 * Helper script to backup a session using the CXF tool.
 * Usage: node backup-session.cjs -i <input-file> -o <output-file>.md
 *        node backup-session.cjs connector ...
 */

const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const skillRoot = path.resolve(__dirname, '..');
const nodeModulesPath = path.join(skillRoot, 'node_modules');

// Check for node_modules in the skill directory
if (!fs.existsSync(nodeModulesPath)) {
  console.warn('Warning: node_modules not found in the skill directory.');
  console.log('If this is your first time using this skill, please run:');
  console.log(`  cd ${skillRoot} && npm install`);
  console.log('');
}

const args = process.argv.slice(2);
const indexPath = path.join(__dirname, '../dist/index.js');

if (!fs.existsSync(indexPath)) {
  console.error(`Error: Compiled index file not found at ${indexPath}`);
  console.error('Please ensure the project is built and "skill/dist" is populated.');
  process.exit(1);
}

const validCommands = ['backup', 'connector', 'validate'];
let finalArgs = [];

if (args.length > 0 && validCommands.includes(args[0])) {
  // If the first argument is a valid command, pass everything through
  finalArgs = [...args];
} else {
  // Default to 'backup' if no valid command is specified
  if (args.length > 0 && args.length < 4) {
    console.warn('Warning: Implicit "backup" command requires -i and -o flags.');
  }
  finalArgs = ['backup', ...args];
}

const result = spawnSync('node', [indexPath, ...finalArgs], {
  stdio: 'inherit',
  shell: false
});

process.exit(result.status ?? 0);
