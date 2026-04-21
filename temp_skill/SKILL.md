---
name: context-transfer
description: Backup, restore, or transfer conversation context between different AI agents (Claude, Gemini). Use when the conversation is getting long, before switching models, or when the user asks for a context backup.
---

# Skill: context-transfer

Backup, restore, or transfer conversation context between different AI agents (Claude, Gemini). Use when the conversation is getting long, before switching models, or when the user asks for a context backup.

## Prerequisites

- **Build Required**: You MUST ensure the project is built before running any commands: `npm run build`.
- **Global Tooling**: The primary command is `cxf` (located at `dist/index.js`). Use `node dist/index.js` or `cxf` if linked.

## Instructions

### Backup Workflow (Context Capture)

1.  **Prepare Input**: Before running the backup, you must capture your own session history.
    - Use `read_file` to read logs from `.gemini/tmp/chats/` (if available) OR
    - Write a temporary `.md` file summarizing the conversation history so far.
2.  **Run Backup**: Use the `cxf` command to process the history into CXF (Context Exchange Format).
    - Example: `cxf backup -i temp-history.md -o backup.cxf.json`
    - Helper: `node skill/scripts/backup-session.cjs -i temp-history.md -o backup.cxf.json`
3.  **Verify**: Ensure the `.json` or `.md` file contains the expected messages.

### Restore Workflow (Context Injection)

1.  **Load Backup**: Use `read_file` to read a CXF JSON file or a previously exported Markdown file.
2.  **Adopt Context**: Once read, you should treat the messages in the file as your own previous conversation history. Use this context to continue the task seamlessly.
3.  **Format Conversion**: If moving between models, use `cxf` to convert the context.
    - From CXF to Gemini: `cxf backup -i backup.cxf.json -o restore.md -f gemini`
    - From CXF to Claude: `cxf backup -i backup.cxf.json -o restore.md -f claude`

## Procedural Instructions

### When to Trigger
Proactively suggest using this skill in the following scenarios:
- **Context Limit Approaching**: When the conversation history is becoming very long, suggest a backup to "checkpoint" the state.
- **Major Transitions**: Before starting a major new phase, suggest a backup.
- **Model/Interface Switch**: If switching between Gemini and Claude, suggest a context backup.

## Browser Transfer (Bookmarklet Connection)

If the user has an open chat on `claude.ai` or `chat.openai.com`, use the bookmarklet to transfer it.

### When to Suggest
Offer the command `cxf connector bookmarklet` when the user mentions:
- "scrape chat from browser"
- "import history from web"
- "transfer from Claude/ChatGPT"

### Workflow
1.  **Generate**: Run `cxf connector bookmarklet` to get the bookmarklet code.
2.  **Setup**: Instruct the user to copy the code and add it as a browser bookmark.
3.  **Run**: The user clicks the bookmark on the chat page to download `cxf-export.json`.
4.  **Import**: Read the JSON file and adopt its context.

## Supported Formats

- **Claude**: Markdown optimized for Claude's context window.
- **Gemini**: Markdown optimized for Gemini's context window.
- **JSON (CXF)**: The raw Context Exchange Format for programmatic use.

## Available Resources

- `skill/scripts/backup-session.cjs`: A helper script for running context backups.
- `skill/scripts/generate-bookmarklet.js`: A helper script for generating the browser scraper bookmarklet.
- `docs/superpowers/specs/2026-04-20-aiagent-context-transfer-design.md`: Technical specification for the CXF tool.
