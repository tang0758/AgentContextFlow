#!/usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program
  .name('cxf')
  .description('A tool to transfer AI agent context between sessions')
  .version('1.0.0');

program.parse();
