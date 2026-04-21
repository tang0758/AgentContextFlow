/**
 * Simple minification and bookmarklet wrapper for JS code.
 */
export function wrapAsBookmarklet(code: string): string {
  // Simple minification:
  let minified = code
    .replace(/\/\/.*$/gm, '')           // Remove single line comments
    .replace(/\/\*[\s\S]*?\*\//g, '')   // Remove multi-line comments
    .replace(/\s+/g, ' ')               // Collapse whitespace
    .trim();

  return `javascript:${encodeURIComponent('(function(){' + minified + '})();')}`;
}
