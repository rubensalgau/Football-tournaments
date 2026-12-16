# Development environment

How to start the project. This is the page the agent must find when asked
"how do I start the project?".

Write commands exactly as they are typed. If a command differs on Windows,
give both versions.

Node and Yarn run only in the container. Git runs on your computer. The
commands are the same on Windows, macOS and Linux, in the folder with
compose.yaml.

## Requirements

- Git (on Windows, Git for Windows: bin\check.cmd needs it).
- Docker Desktop, started. Nothing else: no Node on your computer.

## Start

```
docker compose up -d
docker compose exec app yarn
docker compose exec app yarn dev
```

The app is at http://localhost:5173. The second command installs the packages:
it is needed the first time and after yarn.lock changes. The first yarn
command may ask to download Yarn 4.18.1: answer Y.

## Stop

Ctrl+C stops yarn dev, then:

```
docker compose down
```

## Other commands

```
docker compose exec app yarn add <package>     add a package (ask the human first)
docker compose exec app yarn build             build the version to publish, in dist/
docker compose exec app yarn preview           see dist/ on port 5173; stop yarn dev first
```

## Common problems

**"Found another Vite dev process for this project"** (2026-12-17)

yarn dev was already running, started in another terminal. The app works: open
http://localhost:5173. To start it again from zero:

```
docker compose restart app
docker compose exec app yarn dev
```
