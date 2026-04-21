# AI Agent Context Transfer Tool Implementation Plan (Phase 5 - Distribution)

> **Goal:** Transform the tool and skill into a self-contained, distributable package that can be installed by anyone via a single URL or .skill file.

---

### Task 1: Consolidate CLI into Skill Directory

**Files:**
- Modify: `package.json` (root)
- Create: `skill/package.json` (mirror or subset of root)

- [ ] **Step 1: Sync dependencies**
Ensure `skill/package.json` contains all runtime dependencies (`commander`, `chalk`, etc.).
- [ ] **Step 2: Automate build-to-skill sync**
Update the root `package.json` "build" script to always copy `dist/` to `skill/dist/`.

### Task 2: Implement "Zero-Setup" Entry Point

**Files:**
- Modify: `skill/scripts/backup-session.js`

- [ ] **Step 1: Robust path resolution**
Update the script to use `__dirname` to find `../dist/index.js` relative to where the skill was installed by Gemini CLI.

### Task 3: Distribution Verification

- [ ] **Step 1: Package as .skill**
Run the `package_skill.cjs` script.
- [ ] **Step 2: Simulate "Other User" installation**
Move the `.skill` file to a completely unrelated folder, run `gemini skills install context-transfer.skill`, and verify it can convert files WITHOUT any global `npm link`.

### Task 4: Global Availability (Optional for users)

- [ ] **Step 1: Instructions in README**
Document how to `npm install -g .` for users who want the `cxf` command available in standard terminals outside of Gemini CLI.
