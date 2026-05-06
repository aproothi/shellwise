#!/usr/bin/env node
import { createInterface } from "readline";
import { Command } from "commander";
import { suggest } from "./ai.js";
import { run } from "./shell.js";

async function main() {
  const program = new Command()
    .name("shellwise")
    .description("Translate plain English to shell commands")
    .argument("<query>", "what you want to do")
    .option("-y, --yes", "run the command without prompting")
    .action(async (query: string, options: { yes?: boolean }) => {
      const { command } = await suggest(query);

      const shouldRun =
        options.yes || (await confirm("\nRun it? [y/N] "));

      if (shouldRun) {
        await run(command);
      }
    });

  await program.parseAsync(process.argv);
}

main();

async function confirm(prompt: string): Promise<boolean> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      rl.close();
      resolve(answer.toLowerCase() === "y");
    });
  });
}
