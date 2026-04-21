/**
 * Browser-side scraping logic for Claude and ChatGPT.
 * This script is intended to be executed in the browser console or as a bookmarklet.
 * 
 * Platforms supported:
 * - Claude.ai:
 *   - User messages: div[data-testid="user-message"]
 *   - Assistant messages: div.font-claude-message
 * - ChatGPT.com:
 *   - User messages: div[data-message-author-role="user"]
 *   - Assistant messages: div[data-message-author-role="assistant"] .markdown
 */

(function() {
  /**
   * Detects the current platform based on the hostname.
   * @returns {'claude' | 'chatgpt' | null}
   */
  function getPlatform() {
    const host = window.location.hostname;
    if (host.includes('claude.ai')) return 'claude';
    if (host.includes('chatgpt.com') || host.includes('openai.com')) return 'chatgpt';
    return null;
  }

  /**
   * Scrapes messages from Claude.ai.
   * @returns {Array<{role: 'user' | 'assistant', content: string}>}
   */
  function scrapeClaude() {
    const messages = [];
    // User messages use data-testid="user-message"
    // Assistant messages use the class .font-claude-message
    const elements = document.querySelectorAll('div[data-testid="user-message"], div.font-claude-message');
    
    elements.forEach(el => {
      const isUser = el.getAttribute('data-testid') === 'user-message';
      // For Claude, these containers are already quite specific to the content.
      const content = el.innerText.trim();
      if (content) {
        messages.push({
          role: isUser ? 'user' : 'assistant',
          content: content
        });
      }
    });
    return messages;
  }

  /**
   * Scrapes messages from ChatGPT.
   * @returns {Array<{role: 'user' | 'assistant', content: string}>}
   */
  function scrapeChatGPT() {
    const messages = [];
    // ChatGPT uses data-message-author-role attribute.
    // Assistant messages often contain buttons, so we target the .markdown container if available.
    const elements = document.querySelectorAll('div[data-message-author-role="user"], div[data-message-author-role="assistant"]');
    
    elements.forEach(el => {
      const role = el.getAttribute('data-message-author-role');
      let contentContainer = el;
      
      if (role === 'assistant') {
        const markdown = el.querySelector('.markdown');
        if (markdown) {
          contentContainer = markdown;
        }
      }
      
      const content = contentContainer.innerText.trim();
      if (content) {
        messages.push({
          role: role,
          content: content
        });
      }
    });
    return messages;
  }

  /**
   * Triggers a browser download of the CXF data as a .json file.
   * @param {Object} data The CXF data object.
   */
  function downloadCXF(data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    a.download = `cxf-export-${timestamp}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 0);
  }

  const platform = getPlatform();
  if (!platform) {
    const errorMsg = 'CXF Scraper: Unsupported platform detected (' + window.location.hostname + ')';
    console.error(errorMsg);
    alert(errorMsg + '\nPlease use Claude.ai or ChatGPT.com.');
    return;
  }

  console.log('CXF Scraper: Detecting messages on ' + platform + '...');

  let history = [];
  try {
    if (platform === 'claude') {
      history = scrapeClaude();
    } else if (platform === 'chatgpt') {
      history = scrapeChatGPT();
    }
  } catch (err) {
    const errorMsg = 'CXF Scraper: Error scraping messages: ' + err.message;
    console.error(errorMsg, err);
    alert(errorMsg + '\nSee console for details.');
    return;
  }

  if (history.length === 0) {
    const warnMsg = 'CXF Scraper: No messages found.';
    console.warn(warnMsg);
    alert(warnMsg + '\nPlease ensure the chat is fully loaded.');
    return;
  }

  const cxf = {
    version: "1.0",
    metadata: {
      source: `browser-scraper-${platform}`,
      timestamp: new Date().toISOString()
    },
    history: history
  };

  downloadCXF(cxf);
  const successMsg = 'CXF Scraper: Context exported successfully (' + history.length + ' messages).';
  console.log(successMsg);
  alert(successMsg);
})();
