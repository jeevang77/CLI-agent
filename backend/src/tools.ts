
export const TOOLS = [
  {
    type: "function" as const,
    name: "BASH",
    description:
      "Execute a bash command inside the project workspace (ls, cat, grep, mkdir, etc.).",
    parameters: {
      type: "object",
      properties: {
        command: {
          type: "string",
          description: "The shell command to run.",
        },
        purpose: {
          type: "string",
          description: "Short explanation for the user of why this command is needed.",
        },
      },
      required: ["command", "purpose"],
    },
  },
];