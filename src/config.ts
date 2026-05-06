import { readFileSync } from "fs";
import { homedir } from "os";
import { join } from "path";

function readEnvFile(): Record<string, string> {
  const paths = [".env", join(homedir(), ".shellwise", ".env")];
  for (const p of paths) {
    try {
      const lines = readFileSync(p, "utf-8").split("\n");
      return Object.fromEntries(
        lines
          .map((l) => l.trim())
          .filter((l) => l && !l.startsWith("#"))
          .map((l) => l.split("=").map((s) => s.trim()) as [string, string])
      );
    } catch {
      // file doesn't exist, try next
    }
  }
  return {};
}

export function getApiKey(): string {
  const env = readEnvFile();
  const key =
    process.env.SHELLWISE_API_KEY ??
    env["SHELLWISE_API_KEY"] ??
    process.env.ANTHROPIC_API_KEY ??
    env["ANTHROPIC_API_KEY"];

  if (!key) {
    console.error(
      "Error: no API key found.\n" +
        "Set SHELLWISE_API_KEY or ANTHROPIC_API_KEY in your environment or a .env file."
    );
    process.exit(1);
  }

  return key;
}
