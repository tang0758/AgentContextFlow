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
