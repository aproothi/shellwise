import Anthropic from "@anthropic-ai/sdk";
import { platform } from "os";
import { getApiKey } from "./config.js";

function buildSystemPrompt(): string {
  const os = platform();
  const shell = process.env.SHELL ?? "unknown";

  return `You are a shell command expert. The user will describe what they want to do in plain English. Respond with the best shell command for their system and a brief explanation.

System info:
- OS: ${os}
- Shell: ${shell}

Response format (always follow this exactly):
COMMAND: <the shell command>

<one or two sentence explanation of what the command does>

No preamble. No alternatives. No markdown. If the command is destructive or irreversible, note that in the explanation.`;
}

export type Suggestion = {
  command: string;
  explanation: string;
};

export async function suggest(query: string): Promise<Suggestion> {
  const client = new Anthropic({ apiKey: getApiKey() });

  let fullText = "";
  process.stdout.write("\n");

  const stream = client.messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: [
      {
        type: "text",
        text: buildSystemPrompt(),
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: [{ role: "user", content: query }],
  });

  for await (const chunk of stream) {
    if (
      chunk.type === "content_block_delta" &&
      chunk.delta.type === "text_delta"
    ) {
      process.stdout.write(chunk.delta.text);
      fullText += chunk.delta.text;
    }
  }

  process.stdout.write("\n");

  const lines = fullText.split("\n");
  const commandLine = lines.find((l) => l.startsWith("COMMAND: "));
  if (!commandLine) {
    console.error("\nError: could not parse command from response.");
    process.exit(1);
  }

  const command = commandLine.replace("COMMAND: ", "").trim();
  const explanation = lines
    .filter((l) => !l.startsWith("COMMAND: "))
    .join("\n")
    .trim();

  return { command, explanation };
}
