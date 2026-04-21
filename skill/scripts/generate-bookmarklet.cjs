const fs = require('fs');
const path = require('path');

function generateBookmarklet() {
  const scraperPath = path.join(__dirname, '../../src/connectors/browser-scraper.js');
  let code = fs.readFileSync(scraperPath, 'utf8');

  // Simple minification:
  // 1. Remove single-line comments
  code = code.replace(/\/\/.*$/gm, '');
  // 2. Remove multi-line comments
  code = code.replace(/\/\*[\s\S]*?\*\//g, '');
  // 3. Replace multiple whitespace with a single space
  code = code.replace(/\s+/g, ' ');
  // 4. Trim leading/trailing whitespace
  code = code.trim();

  const bookmarklet = `javascript:${encodeURIComponent('(function(){' + code + '})();')}`;
  return bookmarklet;
}

if (require.main === module) {
  console.log(generateBookmarklet());
}

module.exports = { generateBookmarklet };
