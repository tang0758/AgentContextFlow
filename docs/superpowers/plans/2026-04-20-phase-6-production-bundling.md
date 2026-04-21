# AI Agent Context Transfer Tool Implementation Plan (Phase 6 - Production Bundle)

> **Goal:** Create a zero-dependency, single-file bundle for the tool to enable seamless distribution via GitHub without requiring users to run `npm install`.

---

### Task 1: Setup Bundling Tool

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Add esbuild**
Run: `npm install --save-dev esbuild`
- [ ] **Step 2: Add bundle script**
Update `package.json` with a `"bundle"` script:
`"bundle": "esbuild src/index.ts --bundle --platform=node --format=esm --outfile=dist/index.js --external:fsevents"`

### Task 2: Refactor for Bundling

**Files:**
- Modify: `src/index.ts`
- Modify: `src/connectors/browser-scraper.js`

- [ ] **Step 1: Fix dynamic imports**
Ensure all dynamic path resolutions (like loading the scraper JS) still work when everything is bundled into one file.
- [ ] **Step 2: Inline the scraper**
Actually, a better way for a bundle is to **inline** the scraper JS text directly into the bundled code so we don't even need a separate `connectors/` folder in the final distribution.

### Task 3: Final Production Skill Packaging

**Files:**
- Modify: `skill/package.json` (Remove all dependencies!)

- [ ] **Step 1: Clean skill directory**
Remove `skill/package.json` dependencies because they are now inlined.
- [ ] **Step 2: Final Build**
Run `npm run bundle` and sync to `skill/dist`.
- [ ] **Step 3: Repackage .skill**
Create the final, tiny, self-contained `context-transfer.skill`.

### Task 4: GitHub Ready Verification

- [ ] **Step 1: Test on a "Clean Room" machine**
Simulate a user who has NOTHING installed but `node`. Verify the skill runs instantly.
