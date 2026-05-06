# easysh

Stop googling shell commands. Just describe what you want in plain English — easysh figures out the command, explains what it does, and asks before running it.

```
$ easysh "find all files larger than 100MB modified in the last week"

COMMAND: find . -size +100M -mtime -7

Finds files over 100MB modified within the last 7 days, searching
recursively from the current directory.

Run it? [y/N]
```

## Install

```bash
npm install -g easysh
```

Requires Node.js 18 or later.

## Setup

easysh uses the Claude AI API. You'll need a free API key:

1. Sign up at [console.anthropic.com](https://console.anthropic.com)
2. Create an API key under **API Keys**
3. Add it to your shell profile (`~/.zshrc` or `~/.bashrc`):

```bash
export ANTHROPIC_API_KEY=your-api-key-here
```

4. Reload your shell: `source ~/.zshrc`

> Already have `ANTHROPIC_API_KEY` set? You're good to go — no extra config needed.

## Usage

```bash
# Get a command suggestion
easysh "compress this directory into a tar.gz"

# Skip the confirmation and run immediately
easysh "show top 10 processes by CPU usage" --yes
```

## Features

- **Platform-aware** — detects your OS and shell so suggestions are always relevant (macOS vs Linux, zsh vs bash)
- **Streaming output** — response prints as it's generated, no waiting for a full response
- **Safe by default** — always shows and explains the command before asking to run it

## License

MIT — Akshit Proothi
