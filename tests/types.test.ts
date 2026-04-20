import { expect, test } from 'vitest';
import { CXF } from '../src/types/cxf';

test('CXF object should match schema', () => {
  const data: CXF = {
    version: "1.0",
    metadata: { 
      source: "test", 
      timestamp: new Date().toISOString() 
    },
    history: [{ role: "user", content: "hello" }]
  };
  expect(data.version).toBe("1.0");
  expect(data.history).toHaveLength(1);
  expect(data.history[0].role).toBe("user");
});

test('CXF should support messages with tools metadata', () => {
  const data: CXF = {
    version: "1.0",
    metadata: { 
      source: "test", 
      timestamp: new Date().toISOString() 
    },
    history: [
      { 
        role: "assistant", 
        content: "Searching for files...",
        tools: [
          { name: "ls", summary: "List files in directory", raw_output_ref: "output/ls.txt" }
        ]
      }
    ]
  };
  expect(data.history[0].tools).toBeDefined();
  expect(data.history[0].tools![0].name).toBe("ls");
});

test('CXF timestamp should be a valid ISO string', () => {
  const timestamp = new Date().toISOString();
  const data: CXF = {
    version: "1.0",
    metadata: { 
      source: "test", 
      timestamp 
    },
    history: []
  };
  
  // Basic ISO 8601 check: YYYY-MM-DDTHH:mm:ss.sssZ
  const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
  expect(data.metadata.timestamp).toMatch(isoRegex);
});
