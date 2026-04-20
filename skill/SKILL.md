# Skill: context-transfer

Backup, restore, or transfer conversation context between different AI agents (Claude, Gemini). Use when the conversation is getting long, before switching models, or when the user asks for a context backup.

## Instructions

- To backup the current session context, prioritize using the provided backup script:
  `node skill/scripts/backup-session.cjs -i <input-file> -o <output-file>.md`
- Ensure the project is built before running the script: `npm run build`.
- CXF (Context Exchange Format) is the universal format for backups, typically stored as JSON.

## Supported Formats

- **Claude**: Markdown optimized for Claude's context window.
- **Gemini**: Markdown optimized for Gemini's context window.
- **JSON (CXF)**: The raw Context Exchange Format for programmatic use.

## Available Resources

- `skill/scripts/backup-session.cjs`: A helper script for running context backups.
- `docs/specs/2026-04-20-aiagent-context-transfer-design.md`: Technical specification for the CXF tool.
