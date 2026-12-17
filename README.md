# my-build (AI Coding Agent CLI)

A terminal-based AI coding agent built from scratch with **Bun**, **TypeScript**, and the **Google GenAI Interactions API** (`@google/genai`). The agent streams responses, maintains multi-turn context, and executes user-approved Windows PowerShell commands inside a sandboxed workspace (`sandbox/`).

## Features

- **Interactive CLI loop** — Prompts for tasks and follow-up questions in the terminal (`exit` to quit).
- **Multi-turn conversations** — Preserves conversation context across turns using `previous_interaction_id`.
- **Streaming agent loop** — Streams text replies live to stdout and accumulates streamed tool-call arguments (`step.start`, `arguments_delta`, `step.stop`), with a `MAX_STEPS` (`10`) safety prompt.
- **Approved `BASH` tool (Windows PowerShell)** — Inspects and edits files inside `sandbox/` after displaying the command's purpose and waiting for `y/n` approval, with output truncated at `3,000` characters (`truncateresult`).
- **Sandboxed workspace** — Restricted to `sandbox/` via both the system prompt (`WORKSPACE`) and process working directory (`cwd`).

## Project Structure

```text
my build/
├── README.md
├── backend/
│   ├── learning-experiments/
│   │   ├── multi-turn-conversations.ts   # Manual multi-turn history experiment
│   │   └── stream.ts                     # Basic streaming experiment
│   ├── src/
│   │   ├── index.ts                      # Entry point & outer chat loop
│   │   ├── agentloop.ts                  # Inner agent loop (Gemini + tool calls)
│   │   ├── prompt.ts                     # System prompt & workspace rules
│   │   ├── tools.ts                      # Function tool schemas (BASH)
│   │   └── utils/
│   │       └── tool.utils.ts             # Readline prompt, PowerShell runner, truncation
│   ├── package.json
│   └── tsconfig.json
└── sandbox/                              # Target workspace the agent operates on
```

## Prerequisites

- **Windows** (command execution uses `powershell.exe`)
- **[Bun](https://bun.sh)**

## Setup

1. Install backend dependencies:

   ```powershell
   cd backend
   bun install
   ```

2. Create a `.env` file inside `backend/` with your Gemini API key:

   ```env
   GEMINI_API_KEY=your_gemini_api_key
   ```

## Usage

Start the CLI agent from `backend/`:

```powershell
cd backend
bun run src/index.ts
```

- When prompted (`hi how can i help today`), type a request (e.g., *"what files are in this workspace?"*).
- Whenever the agent proposes a `BASH` command, review its **Purpose** and **Command**, then enter `y` to run it or `n` to deny it.
- Type `exit` to close the CLI.


## Notes

- Built as a step-by-step learning implementation using `ai.interactions.create` (`gemini-3.5-flash-lite`) with `@google/genai`.
- `backend/learning-experiments/` contains standalone scripts for testing streaming and manual multi-turn history.
