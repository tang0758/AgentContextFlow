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

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (!parsingHistory) {
        if (line.startsWith('Source:')) {
          source = line.replace('Source:', '').trim();
        } else if (line.startsWith('Timestamp:')) {
          timestamp = line.replace('Timestamp:', '').trim();
        } else if (line.startsWith('Topic:')) {
          topic = line.replace('Topic:', '').trim();
        } else if (line.startsWith('## History')) {
          parsingHistory = true;
        }
        continue;
      }

      // Parsing History
      if (line.startsWith('### ')) {
        // Save previous message if exists
        if (currentRole) {
          history.push({
            role: currentRole,
            content: currentContent.join('\n').trim()
          });
        }
        
        const roleStr = line.replace('### ', '').trim().toLowerCase();
        if (roleStr === 'user' || roleStr === 'assistant' || roleStr === 'system') {
          currentRole = roleStr as Message['role'];
        } else {
          currentRole = 'user'; // Default or handle error
        }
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
