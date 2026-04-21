import { CXF, Message } from '../types/cxf.js';
import { BaseAdapter } from './base.js';

/**
 * Adapter for Gemini CLI raw session JSON logs.
 * Handles both old array format and new object format with 'messages' array.
 */
export class GeminiCliAdapter implements BaseAdapter {
  readonly name = 'GeminiCLI';

  canHandle(rawData: string): boolean {
    try {
      const data = JSON.parse(rawData);
      // Case 1: Array of messages
      if (Array.isArray(data) && data.length > 0) {
        return data[0].role !== undefined || data[0].type !== undefined;
      }
      // Case 2: Object with 'messages' array
      if (data.messages && Array.isArray(data.messages)) {
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  toCXF(rawData: string): CXF {
    const root = JSON.parse(rawData);
    const rawMessages = Array.isArray(root) ? root : (root.messages || []);
    
    const history: Message[] = rawMessages
      .filter((msg: any) => msg.type !== 'info') // Skip info messages
      .map((msg: any) => {
        let content = '';
        const rawContent = msg.content;

        if (typeof rawContent === 'string') {
          content = rawContent;
        } else if (Array.isArray(rawContent)) {
          // Handle content as array of {text: "..."}
          content = rawContent.map((p: any) => p.text || '').join('\n');
        } else if (rawContent && typeof rawContent.text === 'string') {
          content = rawContent.text;
        } else if (Array.isArray(msg.parts)) {
          content = msg.parts.map((p: any) => p.text || '').join('\n');
        }

        // Map roles: 'gemini' or 'model' -> 'assistant'
        let role: 'user' | 'assistant' | 'system' = 'user';
        const rawType = msg.type || msg.role;
        if (rawType === 'gemini' || rawType === 'model' || rawType === 'assistant') {
          role = 'assistant';
        } else if (rawType === 'system') {
          role = 'system';
        }

        return { role, content };
      });

    return {
      version: '1.0',
      metadata: {
        source: 'gemini-cli-raw',
        timestamp: root.lastUpdated || new Date().toISOString(),
        topic: root.sessionId
      },
      history
    };
  }

  fromCXF(cxf: CXF): string {
    const raw = cxf.history.map(msg => ({
      type: msg.role === 'assistant' ? 'gemini' : msg.role,
      content: [{ text: msg.content }]
    }));
    return JSON.stringify({ messages: raw }, null, 2);
  }
}
