# Football Tournaments

Web app for organizing football tournaments, as a league or a knockout.
School project for Web Technologies and Applications, 2026-2027.

Live: https://rubensalgau.github.io/Football-tournaments/

## Start

You need Git and Docker Desktop.

```
docker compose up -d
docker compose exec app yarn
docker compose exec app yarn dev
```

Then open http://localhost:5173. More in docs/dev-environment.md.

## Made with

Vue 3, Vue Router, Vite, Tailwind CSS, Bootstrap Icons, Yarn 4, Docker.

## Documents

- docs/mockups/: the Excalidraw mockups; open them at https://excalidraw.com
- docs/architecture.md: the screens, the roles and how the parts connect
- docs/decisions.md: why things are the way they are
- AGENTS.md: the entry point for AI agents
