
export const TOOLS = [
  {
    type: "function" as const,
    name: "BASH",
    description:
      "Execute a Windows PowerShell command inside the project workspace (e.g., Get-ChildItem, Get-Content, Select-String, New-Item, Set-Content).",
    parameters: {
      type: "object",
      properties: {
        command: {
          type: "string",
          description: "The PowerShell command to run.",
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