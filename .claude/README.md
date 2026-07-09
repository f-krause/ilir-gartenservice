# Claude Code Configuration

This directory contains configuration and utility scripts for [Claude Code](https://docs.anthropic.com/en/docs/claude-code), including hooks and sandbox settings.

## What are hooks?

Hooks let Claude Code run shell commands automatically at certain lifecycle events — e.g. when it finishes executing, or when it requests a permission. This project uses macOS desktop notifications to keep you informed without having to watch the terminal.

## Notification events

| Hook | Script | Trigger |
|---|---|---|
| `Notification` (permission prompt) | `utils/permission-alert.sh` | Claude asks for a permission you haven't pre-approved |
| `Stop` | `utils/execution-finished.sh` | Claude finishes a top-level execution |

## Sandbox settings

This project enables Claude Code sandboxing in `.claude/settings.json` and auto-allows commands that can run inside the sandbox:

```json
{
  "sandbox": {
    "enabled": true,
    "autoAllowBashIfSandboxed": false
  }
}
```

`autoAllowBashIfSandboxed` means sandboxed Bash commands do not require manual approval. This auto-allow behavior is independent of the active Claude Code permission mode.

> **Important:** Even if Claude Code is not in `acceptEdits` mode, sandboxed Bash commands run automatically when `autoAllowBashIfSandboxed` is enabled. This includes Bash commands that modify files within the sandbox boundaries. In other words, file edits made through Bash can execute without prompting, even when direct file-edit tools would normally require approval.

The command still runs with the configured sandbox restrictions, including denied filesystem paths and allowed network domains.

`allowUnsandboxedCommands` (default: true) controls Claude Code's escape hatch for commands that cannot run inside the sandbox. Omitting the setting still allows Claude to request an unsandboxed retry with `dangerouslyDisableSandbox`. That retry bypasses the sandbox and falls back to the regular permission flow.

### Permission modes and sandboxing

How sandboxed Bash and unsandboxed retries behave:

| Mode | Sandboxed Bash with `autoAllowBashIfSandboxed` | Unsandboxed retry when `allowUnsandboxedCommands` is `true` |
|---|---|---|
| `default` | Runs without prompting if it stays inside the sandbox. | Uses the normal permission flow; usually asks before running. |
| `acceptEdits` | Runs without prompting if it stays inside the sandbox. | May be auto-approved for operations this mode allows; otherwise asks. |
| `plan` | Can still run sandboxed read/exploration commands without prompting. | Should not make changes without leaving plan/approval flow. Do not treat this as isolation. |
| `auto` | Runs without prompting if it stays inside the sandbox. | May be approved by Claude Code's safety checks without a manual prompt. This is the main risk with unsandboxed retries. |
| `dontAsk` | Runs without prompting if it stays inside the sandbox. | Permission prompts are denied instead of shown. |
| `bypassPermissions` | Runs without prompting if it stays inside the sandbox. | Runs without prompts or safety checks. Only use inside strong external isolation. |

In short: `autoAllowBashIfSandboxed` controls commands that stay inside the sandbox. `allowUnsandboxedCommands` controls whether Claude may request a retry outside the sandbox; once outside, the active permission mode decides whether that retry is allowed.

For stricter sandboxing, explicitly set:

```json
{
  "sandbox": {
    "enabled": true,
    "allowUnsandboxedCommands": false,
    "autoAllowBashIfSandboxed": true // optional if sandboxed commands should be auto-allowed 
  }
}
```

This disables the `dangerouslyDisableSandbox` escape hatch. Commands must then either run sandboxed or be explicitly listed in `excludedCommands`.

For stronger isolation, run the whole Claude process inside an external sandbox runtime, such as [Anthropic Sandbox Runtime](https://github.com/anthropic-experimental/sandbox-runtime) or [fence](https://github.com/fencesandbox/fence):

```bash
srt --settings ./srt-settings.json claude
```

## Setup

### 1. Install `terminal-notifier`

The scripts rely on [`terminal-notifier`](https://github.com/julienXX/terminal-notifier), a macOS CLI tool for sending native notifications.

```bash
brew install terminal-notifier
```

### 2. Make the scripts executable

Run this once from the project root:

```bash
chmod +x .claude/utils/permission-alert.sh .claude/utils/execution-finished.sh
```

### 3. That's it

The paths in `.claude/settings.json` already point to `.claude/utils/`, so the hooks will work out of the box after step 2.

> **Note:** If Claude Code does not resolve relative paths correctly in your setup, replace the paths in `settings.json` with absolute paths, e.g.:
> ```json
> "command": "/absolute/path/to/your/project/.claude/utils/execution-finished.sh"
> ```


## Symlinking skills between .agents and .claude

```bash
ln -s ../../.agents/skills/ai-engineering .claude/skills/ai-engineering
```