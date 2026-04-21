import { ClaudeAdapter } from './claude.js';
import { GeminiAdapter } from './gemini.js';
import { GeminiCliAdapter } from './gemini-cli.js';
import { CxfAdapter } from './cxf.js';
import { BaseAdapter } from './base.js';

export const adapters: BaseAdapter[] = [
  new ClaudeAdapter(),
  new GeminiAdapter(),
  new GeminiCliAdapter(),
  new CxfAdapter()
];

export function getAdapterForInput(content: string): BaseAdapter | undefined {
  return adapters.find(a => a.canHandle(content));
}

export function getAdapterForFormat(format: string): BaseAdapter | undefined {
  return adapters.find(a => a.name.toLowerCase() === format.toLowerCase());
}

export { ClaudeAdapter, GeminiAdapter, GeminiCliAdapter, CxfAdapter };
