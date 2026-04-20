# Design Document: AI Agent Context Transfer Tool

## 1. Objective
Create a CLI utility and a Gemini CLI Skill that enables users to backup, restore, and transfer conversation context between different AI agents (Claude, Gemini, OpenAI) using a smart-summary approach.

## 2. Core Concepts
- **CXF (Context Exchange Format)**: A universal JSON-based schema defined for this tool.
- **Smart-Summary**: Storing raw message history while providing summarized or metadata-only records for large tool outputs to optimize for token usage and storage.
- **CLI Utility**: A Node.js/TypeScript application to handle file transformations.
- **Agent Skill**: A set of instructions for Gemini CLI to automate the backup process during a session.

## 3. Architecture & Data Flow
1. **Export**: Extract raw logs from source (CLI history or Web export).
2. **Transform**: Convert source logs into CXF (Smart-Summary).
3. **Store**: Save CXF file as a backup.
4. **Import/Restore**: Convert CXF into the target AI's specific format (e.g., a `.gemini.md` file or a prompt injection).

## 4. Proposed CXF Schema (Draft)
```json
{
  "version": "1.0",
  "metadata": {
    "source": "gemini-cli",
    "timestamp": "2026-04-20T12:00:00Z",
    "topic": "ai-agent-design"
  },
  "history": [
    {
      "role": "user",
      "content": "Create a new project..."
    },
    {
      "role": "assistant",
      "content": "Sure, I have used 'write_file' to...",
      "tools": [
        {
          "name": "write_file",
          "summary": "Created design.md",
          "raw_output_ref": "optional_path_to_large_log.txt"
        }
      ]
    }
  ]
}
```

## 5. Implementation Phases
- **Phase 1**: Define the CXF schema and implement the basic CLI (Node.js).
- **Phase 2**: Add "Adapters" for Claude (export) and Gemini (import/restore).
- **Phase 3**: Create the Gemini CLI Skill for automated triggers.

## 6. Success Criteria
- Successfully convert a Claude conversation export to a Gemini-readable format.
- Restore a session backup and have the agent understand the previous context without exceeding the token limit.
