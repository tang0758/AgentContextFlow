---
name: context-transfer
description: Backup, restore, or transfer conversation context between different AI agents (Claude, Gemini). Use when the conversation is getting long, before switching models, or when the user asks for a context backup.
---

# Skill: context-transfer

Backup, restore, or transfer conversation context between different AI agents (Claude, Gemini). Use when the conversation is getting long, before switching models, or when the user asks for a context backup.

## Instructions

- To backup the current session context, prioritize using the provided backup script:
  `node skill/scripts/backup-session.cjs -i <input-file> -o <output-file>.md`
- Ensure the project is built before running the script: `npm run build`.
- CXF (Context Exchange Format) is the universal format for backups, typically stored as JSON.

## Procedural Instructions

### When to Trigger
Proactively suggest using this skill in the following scenarios:
- **Context Limit Approaching**: When the conversation history is becoming very long (e.g., after numerous tool calls or extensive code reads), suggest a backup to "checkpoint" the state before context degradation or performance issues occur.
- **Major Transitions**: Before starting a major new phase, sub-project, or significant architectural change, recommend a backup to ensure a clean state can be transferred or restored if needed.
- **Model/Interface Switch**: If the user mentions switching to a different AI model (e.g., moving from Gemini to Claude) or a different interface, suggest a context backup in the appropriate format.

## Browser Transfer (Bookmarklet Connection)

If the user has an open chat on `claude.ai` or `chat.openai.com`, the AI can help them transfer it using a Bookmarklet.

### When to Suggest
Offer the command `cxf connector bookmarklet` when the user mentions:
- "scrape chat from browser"
- "import history from web"
- "get history from web"
- "transfer from Claude/ChatGPT"

### Workflow
1. **Generate**: Run `cxf connector bookmarklet` to get the bookmarklet code.
2. **Setup**: Instruct the user to copy the code and add it as a browser bookmark.
3. **Run**: The user clicks the bookmark on the chat page to download the `cxf-export.json`.
4. **Import**: Use the JSON file with the backup command or other tools to restore context.

## Supported Formats

- **Claude**: Markdown optimized for Claude's context window.
- **Gemini**: Markdown optimized for Gemini's context window.
- **JSON (CXF)**: The raw Context Exchange Format for programmatic use.

## Available Resources

- `skill/scripts/backup-session.cjs`: A helper script for running context backups.
- `skill/scripts/generate-bookmarklet.js`: A helper script for generating the browser scraper bookmarklet.
- `docs/superpowers/specs/2026-04-20-aiagent-context-transfer-design.md`: Technical specification for the CXF tool.
