# AI Agent Context Transfer Tool Implementation Plan (Phase 2)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement Claude and Gemini adapters to enable real-world context conversion.

**Architecture:** Create an `Adapter` interface and implement `ClaudeAdapter` and `GeminiAdapter`.

---

### Task 1: Create Adapter Interface

**Files:**
- Create: `src/adapters/base.ts`

- [ ] **Step 1: Define the BaseAdapter interface**
```typescript
import { CXF } from '../types/cxf';

export interface BaseAdapter {
  name: string;
  // Convert from source raw data to CXF
  toCXF(rawData: string): CXF;
  // Convert from CXF to target format
  fromCXF(cxf: CXF): string;
}
```

- [ ] **Step 2: Commit**
`git add src/adapters/base.ts`
`git commit -m "feat: add base adapter interface"`

### Task 2: Implement Claude Adapter (Import)

**Files:**
- Create: `src/adapters/claude.ts`
- Test: `tests/claude-adapter.test.ts`

- [ ] **Step 1: Implement toCXF for Claude JSON exports**
- [ ] **Step 2: Write tests with a sample Claude JSON fragment**
- [ ] **Step 3: Run tests and verify PASS**
- [ ] **Step 4: Commit**
`git commit -m "feat: implement claude adapter"`

### Task 3: Implement Gemini Adapter (Export/Restore)

**Files:**
- Create: `src/adapters/gemini.ts`
- Test: `tests/gemini-adapter.test.ts`

- [ ] **Step 1: Implement fromCXF to generate .gemini.md format**
- [ ] **Step 2: Write tests**
- [ ] **Step 3: Run tests and verify PASS**
- [ ] **Step 4: Commit**
`git commit -m "feat: implement gemini adapter"`

### Task 4: Connect CLI to Adapters

**Files:**
- Modify: `src/index.ts`

- [ ] **Step 1: Update backup command to use adapters based on file extension or flags**
- [ ] **Step 2: Verify full conversion: Claude JSON -> CXF -> Gemini MD**
- [ ] **Step 3: Commit**
`git commit -m "feat: connect cli to adapters"`
