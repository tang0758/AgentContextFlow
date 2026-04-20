# Skill: context-transfer

Backup, restore, or transfer conversation context between different AI agents (Claude, Gemini, OpenAI). Use when the conversation is getting long, before switching models, or when the user asks for a context backup.

## Instructions

- Use the `cxf` command to perform backups.
- To backup the current session to Gemini format: `node <path-to-dist>/index.js backup -i <input-file> -o <output-file>.md`
- CXF (Context Exchange Format) is the universal format for backups.
