import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import { wrapAsBookmarklet } from '../../dist/utils/bookmarklet.js';

async function generateBookmarklet() {
  const scraperUrl = new URL('../../dist/connectors/browser-scraper.js', import.meta.url);
  const scraperPath = fileURLToPath(scraperUrl);
  
  try {
    const code = await fs.readFile(scraperPath, 'utf8');
    return wrapAsBookmarklet(code);
  } catch (error) {
    console.error(`Error: Could not read scraper at ${scraperPath}. Have you run 'npm run build'?`);
    process.exit(1);
  }
}

const bookmarklet = await generateBookmarklet();
console.log(bookmarklet);
