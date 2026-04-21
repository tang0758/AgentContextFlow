---
name: context-transfer
description: "Backup, restore, or transfer conversation context between AI agents. Use when context is long, before switching models, or when the user asks for a backup. Supports Claude, Gemini, and Browser Scraper JSON."
---

# Context Transfer Skill

## Prerequisites
- Node.js installed on the system.
- Build the tool if running from source: `npm run build`.

## Instructions

### 1. Perform a Backup
When the user asks to backup the conversation or when history is too long:
- **Default Format**: ALWAYS use `.md` (Markdown) for the output file unless the user explicitly requests JSON. This ensures the best readability for AI agents and human users.
- **Input Detection**: Use the `cxf` tool. It automatically detects the input format (Gemini CLI raw logs, Claude JSON, etc.).
- **Command**: `node skill/scripts/backup-session.cjs -i <input-file> -o <output-file>.md`

### 2. Restore/Import Context
When the user provides a previously backed up `.md` or `.json` file:
- **Analyze File**: Read the file content using standard file tools.
- **Adopt Context**: Once read, inform the user you have understood the previous context and are ready to continue from where the last session left off.
- **Conversion**: If the user provides a JSON export (e.g., from the Browser Scraper), convert it to `.md` first for better internal processing.

### 3. Browser Transfer
If the user wants to grab a chat from `claude.ai` or `chat.openai.com`:
- **Offer Tool**: Run `cxf connector bookmarklet` to give the user the scraping script.
- **Workflow**: Instruct the user to save the bookmarklet, run it on the chat page, and upload the resulting JSON file here.

## When to Trigger
- **Context Limit Approaching**: When you feel the conversation is getting too long for the current model.
- **Major Transitions**: Before starting a new Phase or a major architectural change.
- **Model/Interface Switch**: When the user indicates they want to move to another AI tool.
- **User Request**: When asked to "backup", "save session", or "export history".

## Available Resources
- **Backup Script**: `skill/scripts/backup-session.cjs` (Main entry point)
- **Bookmarklet Logic**: `dist/connectors/browser-scraper.js` (Inlined in CLI)
- **Tech Spec**: `docs/superpowers/specs/2026-04-20-aiagent-context-transfer-design.md`
