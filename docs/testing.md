# Testing

How to check that something works. Read this before saying that it does.

## The quick check

```
bin/check          macOS, Linux, Git Bash
bin\check.cmd      Windows (cmd or PowerShell)
```

Out of the box, bin/check verifies the agent configuration: AGENTS.md has no
TODO left and stays short, every document in docs/ has its line in AGENTS.md
and every line points to a file that exists, CLAUDE.md and
.github/copilot-instructions.md point to AGENTS.md instead of copying it.

When the project has code, add its own checks (lint, tests) at the marked
place at the end of bin/check, so one command still answers "is it green?".

## Rules

- "Done" is said only after bin/check is green and the behaviour was tried by hand.
- A failing test is reported, not removed or rewritten to pass.

## Browser tests

Playwright is not installed yet. It is a new dependency: the agent asks first.

- Install, once there is a package.json:
  npm install -D @playwright/test
  npx playwright install chromium
- Tests live in tests/, one file per spec, named <feature>.spec.js, with one
  test per Behavior line.
- Run all: npx playwright test
- Run one file: npx playwright test tests/<feature>.spec.js

If the project uses another package manager or runs in a container, change
these commands to match docs/dev-environment.md.
