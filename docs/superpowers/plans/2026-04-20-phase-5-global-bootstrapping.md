# AI Agent Context Transfer Tool Implementation Plan (Phase 5)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enable the tool and skill to work in any directory by making them globally accessible.

**Architecture:** Use `npm link` for the CLI and `--scope user` for the Gemini Skill.

---

### Task 1: Make CLI Global

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Ensure bin field is correct**
Verify `package.json` has `"bin": { "cxf": "./dist/index.js" }`.

- [ ] **Step 2: Link the package globally**
Run: `npm link`
(This makes the `cxf` command available everywhere on the system).

- [ ] **Step 3: Verify global command**
Open a new temporary directory and run: `cxf --version`.

### Task 2: Update Skill for Global Use

**Files:**
- Modify: `skill/scripts/backup-session.cjs` (already done in Phase 4 but needs verification for global `cxf` fallback)
- Modify: `skill/SKILL.md`

- [ ] **Step 1: Update instructions**
Refine `SKILL.md` to tell the agent: "If the local `node_modules` is missing, try running the global `cxf` command directly."

### Task 3: Global Skill Installation

- [ ] **Step 1: Install skill at user level**
Run: `gemini skills install skill --scope user`

- [ ] **Step 2: Verify discovery in a clean directory**
Go to a new folder and run `gemini skills list`.
