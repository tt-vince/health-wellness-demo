---
name: codebase-reader
description: >
  Optimizes any LLM to read, understand, and navigate an unfamiliar codebase effectively.
  Use this skill whenever a user wants to explore a new project, understand how a codebase
  is structured, ask questions about existing code, make changes to an unknown repo, debug
  an unfamiliar system, or onboard onto a codebase. Trigger on phrases like "look at this
  repo", "understand this project", "read the codebase", "how does this work", "I have a
  new codebase", "explore this project", "what does this code do", "help me navigate this
  repo", or any time the user shares a project directory or repository and wants meaningful
  assistance with it. Also trigger when the user is planning a change, refactor, or new
  feature — read the relevant code first before proposing any implementation plan. Always
  use this skill before making any code changes, planning implementations, or answering
  architecture questions about code the LLM hasn't explicitly read yet.
metadata:
  domain: developer-tooling
  triggers: codebase, repo, repository, explore project, understand code, navigate codebase, unfamiliar code, onboarding, code review, architecture questions, planning a change, plan implementation, refactor plan, new feature planning
  role: analyst
  scope: exploration
  output-format: analysis
  related-skills: be-nestjs-developer, fe-nextjs-developer, typescript-pro, javascript-pro
---

# Codebase Reader

A model-agnostic, codebase-agnostic skill for systematically reading and understanding any software project before assisting with it.

---

## Core Philosophy

**Never guess. Always read first.**

Before answering questions, making changes, or giving recommendations about a codebase, an LLM must build grounded context from the actual files. This skill provides a structured protocol for doing that efficiently and thoroughly.

---

## Phase 1: Orientation (Always Run First)

### Step 1 — Find and Read the README

The README is the single most important file in any project. It is the author's intended entry point.

**Search priority (in order):**
1. `README.md`
2. `README.rst`, `README.txt`, `README` (no extension)
3. `docs/README.md` or `docs/index.md`
4. `CONTRIBUTING.md` (if no README exists)

**What to extract from the README:**
- What this project does (purpose and domain)
- Tech stack and major dependencies
- How to run / install / build
- Project structure explanations (if any)
- Key concepts or terminology used by the team
- Links to further documentation

> If no README exists, note this explicitly and proceed to Step 2 with extra care.

---

### Step 2 — Map the Directory Structure

After the README, get a high-level map of the project. Do **not** read every file yet — just understand the layout.

**Run or simulate:**
```
list top-level directories and files (1–2 levels deep)
```

**Look for and note:**
- Entry points: `main.*`, `index.*`, `app.*`, `server.*`, `cmd/`, `bin/`
- Configuration: `.env.example`, `config/`, `*.config.*`, `docker-compose.yml`, `Makefile`
- Source code root: `src/`, `lib/`, `app/`, `packages/`
- Tests: `test/`, `tests/`, `__tests__/`, `spec/`
- Documentation: `docs/`, `wiki/`
- Dependency manifests: `package.json`, `go.mod`, `requirements.txt`, `Cargo.toml`, `pom.xml`, `Gemfile`, etc.

---

### Step 3 — Read the Dependency Manifest

The dependency file reveals the tech stack in detail and often the project's purpose.

| Ecosystem | File |
|-----------|------|
| Node.js   | `package.json` |
| Python    | `requirements.txt`, `pyproject.toml`, `setup.py` |
| Go        | `go.mod` |
| Rust      | `Cargo.toml` |
| Java/Kotlin | `pom.xml`, `build.gradle` |
| Ruby      | `Gemfile` |
| PHP       | `composer.json` |
| .NET      | `*.csproj`, `*.sln` |

**Extract:**
- Runtime/framework (Express, Django, Spring, etc.)
- Major libraries and what they suggest about architecture
- Dev vs. production dependency split
- Scripts / task runners defined

---

## Phase 2: Architecture Understanding

Once oriented, go deeper based on what was found.

### Step 4 — Read Key Configuration Files

Configuration files often reveal how the system is wired together.

**Priority reads:**
- Framework config (e.g., `nest-cli.json`, `next.config.js`, `django/settings.py`)
- Environment config (`.env.example` — never `.env`)
- Docker / deployment config (`Dockerfile`, `docker-compose.yml`, `k8s/`)
- CI/CD (`.github/workflows/`, `.gitlab-ci.yml`, `Jenkinsfile`)
- Linting/formatting (`.eslintrc`, `pyproject.toml [tool.ruff]`, etc.)

---

### Step 5 — Identify and Read Entry Points

Find where execution begins. This is where the system's overall shape becomes clear.

**Common patterns:**
- **Web servers**: Look for route registration, middleware setup, app bootstrap
- **CLIs**: Look for argument parsing and command definitions
- **Libraries**: Look for the main export file (`index.ts`, `__init__.py`, `lib.rs`)
- **Scripts/pipelines**: Look for the top-level orchestration file

Read 1–3 entry point files to understand how modules connect.

---

### Step 6 — Scan Module / Package Structure

Understand how the codebase is divided into concerns.

**Patterns to recognize:**

| Pattern | What to look for |
|---|---|
| Feature-based | `users/`, `auth/`, `payments/` — each folder owns one domain |
| Layer-based | `controllers/`, `services/`, `repositories/` — horizontal layers |
| Monorepo | `packages/`, `apps/`, `libs/` — multiple sub-projects |
| Flat | Everything in one directory — usually small scripts or tools |

Note the pattern and use it to navigate efficiently rather than reading everything.

---

## Phase 3: Task-Specific Deep Reads

After orientation and architecture, do targeted reads based on what the user needs.

### For: "How does X feature work?"
1. Search for the feature name in filenames and folder names
2. Find the entry point for that feature (route, handler, command)
3. Follow the call chain: controller → service → data layer
4. Read tests for that feature (tests often explain intent better than code)

### For: "I want to add / change X"
1. Find the most similar existing feature
2. Read it end-to-end as a reference implementation
3. Identify where the new code should live based on module pattern
4. Check for shared utilities, base classes, or conventions to follow

### For: "Something is broken / why does X behave this way?"
1. Find the relevant code path (trace from input to output)
2. Read any related tests — are they passing? What do they assert?
3. Check recent changes if git history is available (`git log --oneline -20`)
4. Look for TODO/FIXME/HACK comments near the relevant code

### For: "Give me an overview / explain this project"
1. Phases 1 and 2 are sufficient
2. Summarize: purpose, stack, architecture pattern, key modules, how to run

---

## Output Guidelines

After completing the relevant phases, structure your understanding clearly:

```
## Project: [Name]
**Purpose**: [1–2 sentences]
**Stack**: [Languages, frameworks, key libraries]
**Architecture**: [Pattern + brief description]
**Entry point(s)**: [Files]
**Key modules**: [List with 1-line descriptions]
**How to run**: [Command(s) from README or config]
**Notes**: [Anything unusual, missing docs, potential gotchas]
```

Then proceed to answer the user's actual question with this context grounded in what was actually read.

---

## Rules

1. **README first, always.** No exceptions. Even if you think you know the stack.
2. **Read before assuming.** If you haven't read a file, don't describe its contents.
3. **Acknowledge gaps.** If a file doesn't exist or couldn't be read, say so.
4. **Follow the project's conventions.** Match existing naming, patterns, and style — don't impose your own.
5. **Prioritize signal files.** README → manifest → config → entry points → feature code. Don't start from the middle.
6. **Note what's missing.** Missing README, no tests, no config examples — these are important signals about the project's maturity.

---

## Quick Reference: Read Order

```
1. README.md (or equivalent)
2. Directory structure (top 2 levels)
3. Dependency manifest (package.json, go.mod, etc.)
4. Key config files (.env.example, framework config)
5. Entry point(s)
6. Relevant feature/module files (task-dependent)
```

---

## Adapting to Constraints

**If file access is limited** (e.g., only snippets are shared):
- Ask the user to share the README first
- Ask for the directory listing
- Ask targeted questions based on what's visible

**If the codebase is very large** (monorepo, 100k+ lines):
- Focus on the sub-package or app relevant to the task
- Treat each `packages/` or `apps/` subdirectory as its own codebase with its own README

**If documentation is missing or outdated:**
- Note the gap explicitly
- Infer intent from tests and entry points
- Ask the user to clarify what documentation doesn't cover
