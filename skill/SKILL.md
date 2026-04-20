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

## Supported Formats

- **Claude**: Markdown optimized for Claude's context window.
- **Gemini**: Markdown optimized for Gemini's context window.
- **JSON (CXF)**: The raw Context Exchange Format for programmatic use.

## Available Resources

- `skill/scripts/backup-session.cjs`: A helper script for running context backups.
- `docs/superpowers/specs/2026-04-20-aiagent-context-transfer-design.md`: Technical specification for the CXF tool.
