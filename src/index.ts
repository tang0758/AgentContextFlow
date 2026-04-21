#!/usr/bin/env node
import { Command } from 'commander';
import * as fs from 'fs/promises';
import * as path from 'path';
import { getAdapterForInput, getAdapterForFormat } from './adapters/index.js';
import { readFileSync } from 'fs';

// Read version from package.json
const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf-8'));

const program = new Command();

program
  .name('cxf')
  .description('AI Agent Context Transfer Tool')
  .version(packageJson.version);

program.command('backup')
  .description('Backup context to CXF')
  .requiredOption('-i, --input <file>', 'Input chat log file')
  .requiredOption('-o, --output <file>', 'Output CXF file')
  .option('-f, --format <format>', 'Explicitly specify output format (e.g., gemini, claude, json)')
  .action(async (options) => {
    try {
      const inputPath = path.resolve(options.input);
      const outputPath = path.resolve(options.output);
      
      console.log(`Reading input from ${inputPath}...`);
      const rawData = await fs.readFile(inputPath, 'utf-8');

      const inputAdapter = getAdapterForInput(rawData);

      if (!inputAdapter) {
        console.error('Error: Could not detect the correct adapter for the input file.');
        process.exit(1);
      }

      console.log(`Detected ${inputAdapter.name} format.`);
      
      const cxf = inputAdapter.toCXF(rawData);
      console.log('Converted to CXF format.');

      let outputData: string;
      const ext = path.extname(outputPath).toLowerCase();
      let format = options.format;

      // Determine output format
      if (!format) {
        if (ext === '.json') {
          format = 'json';
        } else if (ext === '.md') {
          format = 'gemini'; // Default .md to gemini for now, or maybe it should be more clever
        }
      }

      if (format === 'json') {
        outputData = JSON.stringify(cxf, null, 2);
      } else if (format) {
        const outputAdapter = getAdapterForFormat(format);
        if (!outputAdapter) {
          console.error(`Error: Unsupported format "${format}".`);
          process.exit(1);
        }
        outputData = outputAdapter.fromCXF(cxf);
      } else {
        console.error(`Error: Could not determine output format. Use -f or specify a file extension (.json, .md).`);
        process.exit(1);
      }

      await fs.writeFile(outputPath, outputData, 'utf-8');
      console.log(`Successfully saved backup to ${outputPath}`);
    } catch (error: any) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
  });

program.command('connector')
  .description('Manage connectors for context acquisition')
  .command('bookmarklet')
  .description('Generate a browser bookmarklet for scraping context')
  .action(async () => {
    try {
      // Use URL for reliable path resolution in ESM
      const scraperUrl = new URL('../src/connectors/browser-scraper.js', import.meta.url);
      const scraperPath = path.resolve(scraperUrl.pathname.startsWith('/') && process.platform === 'win32' 
        ? scraperUrl.pathname.substring(1) 
        : scraperUrl.pathname);

      let code = await fs.readFile(scraperPath, 'utf8');

      // Simple minification:
      code = code.replace(/\/\/.*$/gm, '');
      code = code.replace(/\/\*[\s\S]*?\*\//g, '');
      code = code.replace(/\s+/g, ' ');
      code = code.trim();

      const bookmarklet = `javascript:${encodeURIComponent('(function(){' + code + '})();')}`;

      console.log('\n--- CXF Browser Scraper Bookmarklet ---');
      console.log('\nCopy the following code into your browser\'s bookmark URL field:');
      console.log('\n' + bookmarklet);
      console.log('\n--- Instructions ---');
      console.log('1. Create a new bookmark in your browser.');
      console.log('2. Set the Name to "Scrape CXF".');
      console.log('3. Paste the code above into the URL field.');
      console.log('4. Go to Claude.ai or ChatGPT.com and click the bookmark to export your context.');
      console.log('----------------------------------------\n');
    } catch (error: any) {
      console.error(`Error generating bookmarklet: ${error.message}`);
      process.exit(1);
    }
  });

program.parse();
