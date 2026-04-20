import { BaseAdapter } from './base.js';
import { CXF, Message } from '../types/cxf.js';

/**
 * Adapter for Gemini's context export format (Markdown based).
 */
export class GeminiAdapter implements BaseAdapter {
  readonly name = 'Gemini';

  /**
   * Detects if this adapter can handle the given raw data.
   * Standard .gemini.md pattern starts with # Context and contains ## History.
   */
  canHandle(rawData: string): boolean {
    const trimmed = rawData.trim();
    return trimmed.startsWith('# Context') && trimmed.includes('## History');
  }

  /**
   * Converts from CXF to Gemini's Markdown format.
   */
  fromCXF(cxf: CXF): string {
    let output = '# Context\n';
    output += `Source: ${cxf.metadata.source}\n`;
    output += `Timestamp: ${cxf.metadata.timestamp}\n`;
    if (cxf.metadata.topic) {
      output += `Topic: ${cxf.metadata.topic}\n`;
    }
    output += '\n## History\n';

    for (const msg of cxf.history) {
      output += `\n### ${msg.role}\n${msg.content}\n`;
    }

    return output.trim() + '\n';
  }

  /**
   * Converts from Gemini's Markdown format to the universal CXF format.
   */
  toCXF(rawData: string): CXF {
    const lines = rawData.split('\n');
    let source = 'Gemini';
    let timestamp = new Date().toISOString();
    let topic: string | undefined;
    const history: Message[] = [];

    let currentRole: Message['role'] | undefined;
    let currentContent: string[] = [];
    let parsingHistory = false;

    const sourceRegex = /^Source:\s*(.+)$/i;
    const timestampRegex = /^Timestamp:\s*(.+)$/i;
    const topicRegex = /^Topic:\s*(.+)$/i;
    const roleRegex = /^###\s*(user|assistant|system)\s*$/i;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trimEnd();

      if (!parsingHistory) {
        let match;
        if ((match = line.match(sourceRegex))) {
          source = match[1].trim();
        } else if ((match = line.match(timestampRegex))) {
          timestamp = match[1].trim();
        } else if ((match = line.match(topicRegex))) {
          topic = match[1].trim();
        } else if (line.startsWith('## History')) {
          parsingHistory = true;
        }
        continue;
      }

      // Parsing History
      let roleMatch;
      if ((roleMatch = line.match(roleRegex))) {
        // Save previous message if exists
        if (currentRole) {
          history.push({
            role: currentRole,
            content: currentContent.join('\n').trim()
          });
        }
        
        currentRole = roleMatch[1].toLowerCase() as Message['role'];
        currentContent = [];
      } else if (currentRole) {
        currentContent.push(line);
      }
    }

    // Push the last message
    if (currentRole) {
      history.push({
        role: currentRole,
        content: currentContent.join('\n').trim()
      });
    }

    return {
      version: '1.0.0',
      metadata: {
        source,
        timestamp,
        topic
      },
      history
    };
  }
}
