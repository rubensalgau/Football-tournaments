# Workflow

How a change gets from an idea to the main branch. Read this before opening a
pull request or making a release.

## For each task

1. Write or update the spec in docs/specs/, starting from docs/specs/TEMPLATE.md.
2. Ask the agent for a plan first, then for the code.
3. Read the diff, run the project, run bin/check.
4. Write what happened in docs/ai-log.md.
5. Commit, push, open a pull request.

## Releases

Every push to main publishes the app: .github/workflows/deploy-pages.yml
installs the packages, runs yarn build and puts dist/ on GitHub Pages.

- Address: https://rubensalgau.github.io/Football-tournaments/
- Result: the "Deploy to GitHub Pages" run, in the Actions tab.
- Once per repository: Settings > Pages > Source: GitHub Actions.
