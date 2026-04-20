import { expect, test, describe } from 'vitest';
import { ClaudeAdapter } from '../src/adapters/claude';

describe('ClaudeAdapter', () => {
  const adapter = new ClaudeAdapter();
  const sampleData = {
    "uuid": "test-uuid",
    "name": "Test Conversation",
    "chat_messages": [
      { "sender": "human", "text": "Hello AI" },
      { "sender": "assistant", "text": "Hello Human" }
    ]
  };
  const sampleJson = JSON.stringify(sampleData);

  test('name should be Claude', () => {
    expect(adapter.name).toBe('Claude');
  });

  test('canHandle should return true for valid Claude JSON', () => {
    expect(adapter.canHandle(sampleJson)).toBe(true);
  });

  test('canHandle should return true for array of messages', () => {
    const arrayData = [
      { "sender": "human", "text": "Hello AI" },
      { "sender": "assistant", "text": "Hello Human" }
    ];
    expect(adapter.canHandle(JSON.stringify(arrayData))).toBe(true);
  });

  test('canHandle should return false for invalid JSON', () => {
    expect(adapter.canHandle('invalid-json')).toBe(false);
  });

  test('canHandle should return false for unrelated JSON', () => {
    expect(adapter.canHandle(JSON.stringify({ some: 'other', data: 123 }))).toBe(false);
  });

  test('toCXF should correctly map Claude data to CXF', () => {
    const cxf = adapter.toCXF(sampleJson);
    
    expect(cxf.version).toBe('1.0.0');
    expect(cxf.metadata.source).toBe('Claude');
    expect(cxf.metadata.topic).toBe('Test Conversation');
    expect(cxf.history).toHaveLength(2);
    
    expect(cxf.history[0].role).toBe('user');
    expect(cxf.history[0].content).toBe('Hello AI');
    
    expect(cxf.history[1].role).toBe('assistant');
    expect(cxf.history[1].content).toBe('Hello Human');
  });

  test('fromCXF should correctly map CXF back to Claude-like JSON', () => {
    const cxf = adapter.toCXF(sampleJson);
    const backToRaw = adapter.fromCXF(cxf);
    const parsed = JSON.parse(backToRaw);
    
    expect(parsed.name).toBe('Test Conversation');
    expect(parsed.chat_messages).toHaveLength(2);
    expect(parsed.chat_messages[0].sender).toBe('human');
    expect(parsed.chat_messages[0].text).toBe('Hello AI');
    expect(parsed.chat_messages[1].sender).toBe('assistant');
    expect(parsed.chat_messages[1].text).toBe('Hello Human');
  });
});
