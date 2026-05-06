import { execa } from "execa";

export async function run(command: string): Promise<void> {
  try {
    await execa(command, { shell: true, stdio: "inherit" });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`\nCommand failed: ${message}`);
    process.exit(1);
  }
}
