# shellwise

Plain-English to shell command translator. Describe what you want to do — shellwise suggests the command, explains it, and optionally runs it.

```
$ shellwise "find all files larger than 100MB modified in the last week"

COMMAND: find . -size +100M -mtime -7

Finds files over 100MB modified within the last 7 days, searching recursively from the current directory.

Run it? [y/N]
```

## Install

```bash
npm install -g shellwise
```

## Setup

Get an API key at [console.anthropic.com](https://console.anthropic.com) and set it in your environment:

```bash
export SHELLWISE_API_KEY=your-api-key-here
```

Or add it to a `.env` file in your working directory (see `.env.example`).

If you already have `ANTHROPIC_API_KEY` set, shellwise will use that as a fallback — no extra setup needed.

## Usage

```bash
# Get a command suggestion
shellwise "compress this directory into a tar.gz"

# Skip the confirmation prompt
shellwise "list all running node processes" --yes
```

## How it works

- Detects your OS and shell at startup and includes them in the prompt so suggestions are platform-appropriate
- Streams the response token-by-token for low perceived latency
- Uses [prompt caching](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching) on the system prompt — repeated invocations get a cache hit, reducing both latency and cost

## License

MIT — Akshit Proothi
