# AI Agent Context Transfer Tool

This tool allows for backing up and transferring AI agent conversation context using the Context Exchange Format (CXF).

## How to Install as a Skill

To use this tool as a Gemini CLI skill, you can install it into your workspace or user scope.

### Prerequisites

- [Gemini CLI](https://github.com/google/gemini-cli) installed.
- Node.js installed (for running the backup scripts).

### Installation

Run the following command from the root of this project:

```bash
gemini skills install skill --scope workspace --consent
```

Or for a global installation:

```bash
gemini skills install skill --scope user --consent
```

### Usage

After installation, you can verify it by running:

```bash
gemini skills list
```

You should see `context-transfer` in the list of enabled skills.

To backup the current session context, the agent can use the provided script:

```bash
node skill/scripts/backup-session.cjs -i <input-file> -o <output-file>.md
```

### Development

To build the project:

```bash
npm run build
```

To run tests:

```bash
npm test
```
