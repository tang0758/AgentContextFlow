import { expect, test, describe } from 'vitest';
import { GeminiAdapter } from '../src/adapters/gemini.js';
import { CXF } from '../src/types/cxf.js';

describe('GeminiAdapter', () => {
  const adapter = new GeminiAdapter();
  const sampleMarkdown = `# Context
Source: Gemini
Timestamp: 2024-04-20T12:00:00Z
Topic: Test Topic

## History

### user
Hello Gemini

### assistant
Hello user
`;

  test('name should be Gemini', () => {
    expect(adapter.name).toBe('Gemini');
  });

  test('canHandle should return true for valid Gemini Markdown', () => {
    expect(adapter.canHandle(sampleMarkdown)).toBe(true);
  });

  test('canHandle should return false for invalid data', () => {
    expect(adapter.canHandle('invalid data')).toBe(false);
    expect(adapter.canHandle('# Context\nNo history here')).toBe(false);
  });

  test('toCXF should correctly map Gemini Markdown to CXF', () => {
    const cxf = adapter.toCXF(sampleMarkdown);
    
    expect(cxf.version).toBe('1.0.0');
    expect(cxf.metadata.source).toBe('Gemini');
    expect(cxf.metadata.topic).toBe('Test Topic');
    expect(cxf.metadata.timestamp).toBe('2024-04-20T12:00:00Z');
    expect(cxf.history).toHaveLength(2);
    
    expect(cxf.history[0].role).toBe('user');
    expect(cxf.history[0].content).toBe('Hello Gemini');
    
    expect(cxf.history[1].role).toBe('assistant');
    expect(cxf.history[1].content).toBe('Hello user');
  });

  test('toCXF should handle missing optional metadata', () => {
    const minimalMarkdown = `# Context
Source: Gemini
Timestamp: 2024-04-20T12:00:00Z

## History

### user
Hello
`;
    const cxf = adapter.toCXF(minimalMarkdown);
    expect(cxf.metadata.topic).toBeUndefined();
    expect(cxf.history).toHaveLength(1);
  });

  test('toCXF should handle empty history', () => {
    const emptyHistoryMarkdown = `# Context
Source: Gemini
Timestamp: 2024-04-20T12:00:00Z

## History
`;
    const cxf = adapter.toCXF(emptyHistoryMarkdown);
    expect(cxf.history).toHaveLength(0);
  });

  test('fromCXF should correctly map CXF back to Gemini Markdown', () => {
    const cxf: CXF = {
      version: '1.0.0',
      metadata: {
        source: 'Gemini',
        timestamp: '2024-04-20T12:00:00Z',
        topic: 'Test Topic'
      },
      history: [
        { role: 'user', content: 'Hello Gemini' },
        { role: 'assistant', content: 'Hello user' }
      ]
    };
    const markdown = adapter.fromCXF(cxf);
    
    expect(markdown).toContain('# Context');
    expect(markdown).toContain('Source: Gemini');
    expect(markdown).toContain('Topic: Test Topic');
    expect(markdown).toContain('## History');
    expect(markdown).toContain('### user');
    expect(markdown).toContain('Hello Gemini');
    expect(markdown).toContain('### assistant');
    expect(markdown).toContain('Hello user');
  });

  test('round trip should preserve data', () => {
    const cxf = adapter.toCXF(sampleMarkdown);
    const markdown = adapter.fromCXF(cxf);
    const cxf2 = adapter.toCXF(markdown);
    
    expect(cxf2.metadata.source).toBe(cxf.metadata.source);
    expect(cxf2.metadata.topic).toBe(cxf.metadata.topic);
    expect(cxf2.metadata.timestamp).toBe(cxf.metadata.timestamp);
    expect(cxf2.history).toEqual(cxf.history);
  });
});
