import { BaseAdapter } from './base';
import { CXF, Message } from '../types/cxf';

export class ClaudeAdapter implements BaseAdapter {
  readonly name = 'Claude';

  canHandle(rawData: string): boolean {
    try {
      const data = JSON.parse(rawData);
      
      // Check for common Claude export patterns
      if (data && typeof data === 'object') {
        // Pattern 1: Object with chat_messages array (provided sample)
        if (Array.isArray(data.chat_messages)) {
          return true;
        }
        
        // Pattern 2: Array of messages with sender human/assistant
        if (Array.isArray(data) && data.length > 0) {
          return data.some(msg => msg.sender === 'human' || msg.sender === 'assistant');
        }
      }
      return false;
    } catch {
      return false;
    }
  }

  toCXF(rawData: string): CXF {
    const data = JSON.parse(rawData);
    let rawMessages: any[] = [];

    if (Array.isArray(data.chat_messages)) {
      rawMessages = data.chat_messages;
    } else if (Array.isArray(data)) {
      rawMessages = data;
    }

    const history: Message[] = rawMessages.map(msg => ({
      role: msg.sender === 'human' ? 'user' : (msg.sender === 'assistant' ? 'assistant' : 'system'),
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
