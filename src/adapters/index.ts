import { ClaudeAdapter } from './claude.js';
import { GeminiAdapter } from './gemini.js';
import { BaseAdapter } from './base.js';

export const adapters: BaseAdapter[] = [
  new ClaudeAdapter(),
  new GeminiAdapter()
];

export function getAdapterForInput(content: string): BaseAdapter | undefined {
  return adapters.find(a => a.canHandle(content));
}

export function getAdapterForFormat(format: string): BaseAdapter | undefined {
  return adapters.find(a => a.name.toLowerCase() === format.toLowerCase());
}

export { ClaudeAdapter, GeminiAdapter };
