import { BaseAdapter } from './base.js';
import { CXF, Message } from '../types/cxf.js';

/**
 * Represents a message in Claude's export format.
 */
interface ClaudeMessage {
  sender: 'human' | 'assistant' | string;
  text: string;
}

/**
 * Adapter for Claude's context export format.
 */
export class ClaudeAdapter implements BaseAdapter {
  readonly name = 'Claude';

  private static readonly ROLE_MAPPING: Record<string, Message['role']> = {
    human: 'user',
    assistant: 'assistant',
  };

  /**
   * Detects if this adapter can handle the given raw data by checking for Claude-specific patterns.
   * @param rawData The raw export data from the source AI.
   */
  canHandle(rawData: string): boolean {
    try {
      const data = JSON.parse(rawData);
      
      if (data && typeof data === 'object') {
        // Pattern 1: Object with chat_messages array (provided sample)
        if (Array.isArray(data.chat_messages)) {
          return true;
        }
        
        // Pattern 2: Array of messages with sender human/assistant
        if (Array.isArray(data) && data.length > 0) {
          return data.every((msg: any) => 
            msg && typeof msg === 'object' && ('sender' in msg)
          );
        }
      }
      return false;
    } catch {
      return false;
    }
  }

  /**
   * Converts from Claude's format to the universal CXF format.
   * @param rawData The raw export data from Claude.
   */
  toCXF(rawData: string): CXF {
    const data = JSON.parse(rawData);
    let rawMessages: ClaudeMessage[] = [];

    if (Array.isArray(data.chat_messages)) {
      rawMessages = data.chat_messages;
    } else if (Array.isArray(data)) {
      rawMessages = data;
    }

    const history: Message[] = rawMessages.map(msg => ({
      role: ClaudeAdapter.ROLE_MAPPING[msg.sender] || 'system',
      content: msg.text || '',
    }));

    return {
      version: '1.0.0',
      metadata: {
        source: this.name,
        timestamp: new Date().toISOString(),
        topic: data.name || undefined
      },
      history
    };
  }

  /**
   * Converts from CXF to Claude's format.
   * @param cxf The universal context exchange format data.
   * @returns A string representing Claude's JSON format.
   */
  fromCXF(cxf: CXF): string {
    const claudeData = {
      name: cxf.metadata.topic,
      chat_messages: cxf.history.map(msg => ({
        sender: msg.role === 'user' ? 'human' : (msg.role === 'assistant' ? 'assistant' : 'system'),
        text: msg.content
      }))
    };
    return JSON.stringify(claudeData, null, 2);
  }
}
