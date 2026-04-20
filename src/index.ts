#!/usr/bin/env node
import { Command } from 'commander';
import * as fs from 'fs/promises';
import * as path from 'path';
import { ClaudeAdapter } from './adapters/claude.js';
import { GeminiAdapter } from './adapters/gemini.js';

const program = new Command();

program
  .name('cxf')
  .description('AI Agent Context Transfer Tool')
  .version('0.1.0');

program.command('backup')
  .description('Backup context to CXF')
  .requiredOption('-i, --input <file>', 'Input chat log file')
  .requiredOption('-o, --output <file>', 'Output CXF file')
  .action(async (options) => {
    try {
      const inputPath = path.resolve(options.input);
      const outputPath = path.resolve(options.output);
      
      console.log(`Reading input from ${inputPath}...`);
      const rawData = await fs.readFile(inputPath, 'utf-8');

      const adapters = [
        new ClaudeAdapter(),
        new GeminiAdapter()
      ];

      const adapter = adapters.find(a => a.canHandle(rawData));

      if (!adapter) {
        console.error('Error: Could not detect the correct adapter for the input file.');
        process.exit(1);
      }

      console.log(`Detected ${adapter.name} format.`);
      
      const cxf = adapter.toCXF(rawData);
      console.log('Converted to CXF format.');

      let outputData: string;
      const ext = path.extname(outputPath).toLowerCase();

      if (ext === '.json') {
        outputData = JSON.stringify(cxf, null, 2);
      } else if (ext === '.md') {
        const geminiAdapter = new GeminiAdapter();
        outputData = geminiAdapter.fromCXF(cxf);
      } else {
        console.error(`Error: Unsupported output extension "${ext}". Use .json or .md.`);
        process.exit(1);
      }

      await fs.writeFile(outputPath, outputData, 'utf-8');
      console.log(`Successfully saved backup to ${outputPath}`);
    } catch (error: any) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
  });

program.parse();
