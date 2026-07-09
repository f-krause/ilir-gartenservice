# Template Repo for Klartext AI

## Description
TODO basic description of the project

## Ilir Gartenservice Astro migration

Astro scaffold for migrating the Squarespace site at `https://watermelon-sepia-ffjb.squarespace.com/` to GitHub Pages.

The real pages are intentionally not implemented yet. Current route files are placeholders only.

### Source archive

- Raw Squarespace pages: `source/squarespace/pages/`
- Captured Squarespace CSS: `source/squarespace/styles/`
- Extracted content/design data: `src/data/squarespace-content.json`
- Image manifest and download log: `source/squarespace/asset-manifest.json`, `source/squarespace/asset-downloads.json`
- Local reference images: `public/assets/reference/`

### Astro commands

```sh
pnpm install
pnpm dev
pnpm build
pnpm extract:squarespace
pnpm fetch:squarespace-assets
```

GitHub Pages deployment is configured in `.github/workflows/deploy.yml`. The production site uses the custom domain `https://www.ilir-gartenservice.com`, so Astro must be built with `PUBLIC_BASE_PATH=/`. Use `PUBLIC_BASE_PATH=/ilir-gartenservice` only when testing the repository subpath on `github.io`.

## Setup Instructions

### Dependency Management with uv
[Install uv](https://docs.astral.sh/uv/getting-started/installation/)

```bash
uv init # Initializes a new project and creates a pyproject.toml file
uv sync # Installs dependencies from pyproject.toml and updates the lock file
uv add <package> # Adds a new package to the project and updates pyproject.toml and the lock file
uv add <package> --optional dev # Adds a new package as an optional dev dependency
uv remove <package> # Removes a package from the project and updates pyproject.toml and
```

### Install Felix' AI Engineering Skillset

```bash
npx skills add f-krause/ai-engineering-skills --skill ai-engineering
```

> Note: make sure to select `Claude Code` with *spacebar* - not enter!

Keep updated with

```bash
npx skills update ai-engineering
```

> *Hint*: Depending on your tech steck, check out other skills (amazing [skills collection](https://officialskills.sh/), or e.g. [Azure](https://github.com/microsoft/azure-skills) or [Gemini](https://github.com/google-gemini/gemini-skills/tree/main))


### Install Klartext Claude Code Plugins

Internal plugin marketplace with shared slash commands (e.g. `/deploy:staging`, `/deploy:prod`).

Install once per developer:

```bash
/plugin marketplace add Klartext-AI/claude-plugins
/plugin install deploy@klartext-plugins
```

Then in each repo adopting a plugin, run **once**:

```bash
/deploy:init
```

Pull latest plugin versions:

```bash
/plugin marketplace update klartext-plugins
```

Source: [Klartext-AI/claude-plugins](https://github.com/Klartext-AI/claude-plugins)


### Code quality: ruff + mypy + pytest

`backend/pyproject.toml` ships with a strict, opinionated config:

- **ruff** — formatter + linter (rules: `E`, `F`, `W`, `I`, `B`, `UP`), line length 120
- **mypy** — `strict = true` with the pydantic plugin
- **pytest** — collects from `backend/tests` and `evals/tests`

Run any of them via the Makefile (`make format`, `make lint`, `make typecheck`, `make test`) or the composite `make check`.

Add a new dev tool with:
```bash
cd backend && uv add --group dev <pkg>
```

## Using Makefile Commands

The project includes a Makefile with convenient commands:

```bash
make sync          # Install/sync backend dependencies (incl. dev group)
make run-backend   # Start the backend server
make run-frontend  # Start the frontend server
make format        # Format Python code with ruff
make lint          # Lint Python code with ruff
make fix           # Auto-fix ruff lint issues
make typecheck     # Static type-check with mypy (strict)
make test          # Run pytest (backend tests + evals/tests)
make check         # Composite quality gate: lint + typecheck + test (used in CI)
```


## Engineering Principles

A concise guide for how we build at Klartext — designed for startup speed today, production quality tomorrow.

### 🎯 Focus & Delivery
- **Deliver fast, fix later** — shipping beats perfecting. Get what matters out the door.
- **80/20** (Pareto Principle) — invest quality where it has the highest impact; don't polish what doesn't matter.
- **Scope-based strictness** — POC/MVP: move fast, accept rough edges. Maintained product: enforce the craftsmanship principles below strictly.

### 🏗️ Structure & Naming
- **Domain-driven naming** — use the customer's terminology (e.g. *Projekt*, *Antrag*) consistently across Notion, board, code, APIs, and docs. Keep a short glossary of key terms.
- **Clean project structure** — layers at the top level (`api/`, `services/`, `models/`, `frontend/`), features inside. A tidy repo scales; a messy one doesn't.

### 🧱 Code Craftsmanship
- **Clean Code** — intention-revealing names, small functions, no dead code. Code is read far more than written.
- **KISS** (Keep It Simple, Stupid) — the dumbest solution that works is usually right.
- **DRY** (Don't Repeat Yourself) — extract real duplication; don't abstract on the first occurrence.
- **YAGNI** (You Aren't Gonna Need It) — build for *now*; no speculative flags or future-proofing.
- **SOLID** (Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion) — sanity check, not dogma.
- **Separation of Concerns** — keep IO, business logic, and presentation apart.
- **Clean Architecture** — dependencies point inward to the domain; frameworks are details.
- **Read the code** — the answer is usually already in the repo.
- **Be impeccable with your word** — commits, PRs, comments, and names mean exactly what they say.

### 🔐 Security & Observability
- **Secrets out of code** — `.env` + secret manager, never committed. Audit dependencies regularly.
- **Validate at the edge** — trust internal code; sanitise external input (users, APIs, files).
- **Log to debug** — structured logs with enough context (request id, user, payload shape) to reproduce any bug without a debugger. Logs are the first thing both humans and AI need.
- **Track errors** — wire an error tracker (Sentry or similar) from day one; silent failures are the worst kind.

### 🎨 Frontend & UX
- **Shneiderman's mantra** — *"Overview first, zoom and filter, then details-on-demand."*
- **Accessibility (a11y)** — semantic HTML, keyboard navigation, sufficient contrast. Free quality wins.
- **Responsive / mobile-first** — design for the small screen first; scale up.
- **Consistent design system** — reuse a component library (shadcn, Mantine, etc.); don't reinvent buttons.
- **Explicit states** — every async surface needs loading, empty, and error states. No spinners-of-death.

### 🔄 Agile & Collaboration
- **Weekly dev stand-up** — short, energising; share updates, learnings, tools.
- **Kanban for prioritisation** — if it's not on the GitHub Project board, it doesn't exist.
- **Weekly/biweekly client check-ins** — keep the feedback loop tight.

### 🔔 Claude Code Notifications (Optional)

You can enable desktop notifications for Claude Code events (e.g. permission prompts, execution finished). There are two ways to set this up:

- **Project-wide** (`.claude/settings.json`) — checked into the repo, applies to everyone working on the project. Use this when the whole team should get notifications.
- **Local only** (`.claude/settings.local.json`) — git-ignored, applies only to you. Use this for personal preference without affecting teammates.

Add the following `hooks` section to either file:

```json
{
  "hooks": {
    "Notification": [
      {
        "matcher": "permission_prompt",
        "hooks": [
          {
            "type": "command",
            "command": "$CLAUDE_PROJECT_DIR/.claude/utils/permission-alert.sh"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "$CLAUDE_PROJECT_DIR/.claude/utils/execution-finished.sh"
          }
        ]
      }
    ]
  }
}
```

The notification scripts live in `.claude/utils/`. Make sure they are executable (`chmod +x`).

### 🤖 AI-Assisted Development (Agentic Coding)
- **Context engineering** — describe the *problem*, not the solution; let the tool propose the approach. Keep `AGENTS.md` (alias `CLAUDE.md`) accurate and current.
- **Close the loop** — give the AI everything needed to debug: server logs, stack traces, screenshots, failing tests, linked GitHub issues. Bad context → bad output.
- **AI-written commits & PRs** — let the AI draft commit messages and PR descriptions from the diff; review and ship. Consistent history with near-zero effort.

### 🚀 Deployment & Quality
- **Tag-based deploys via GitHub Actions** — push `staging-*` or `v*` tags (see [SemVer](https://semver.org/)); CI runs lint + typecheck + tests, then deploys. No manual prod pushes. Use the `/deploy:staging` and `/deploy:prod` slash commands from the [Klartext Claude Code plugins](#install-klartext-claude-code-plugins).
- **Tests early, not obsessively** — a few meaningful tests beat a large untouched suite. Don't let coverage become a blocker.

## Nice Libraries

### Better T-Stack

https://www.better-t-stack.dev/new

### AI skills

- https://officialskills.sh/
- https://skills.sh/

### Frontend Collections

- https://reactbits.dev/
- https://ui.shadcn.com/docs/directory
- https://github.com/birobirobiro/awesome-shadcn-ui
- https://mantine.dev
- https://daisyui.com
- https://heroui.com
- https://elements.ai-sdk.dev/
- https://tailark.com/
- https://linear.app/
- https://21st.dev/community/components
