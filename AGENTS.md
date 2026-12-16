# Tournament Organizer

Web app for organizing football tournaments in league format: teams, matches
and scores. School project; other sports may follow. No code yet.

## Non-standard
- Stack, set by the course: Vue 3, Vue Router, Vite 8, Tailwind 4, Bootstrap Icons, Yarn 4, Docker.
- Vue 3 with the Composition API only: <script setup>, ref(), JavaScript (no
  TypeScript), Tailwind classes. Never the Options API (export default { data() }).
- Node and Yarn run only in the container. Never npm, never on the host.
- No server or database yet: data lives in memory and resets on reload.
- The role (organizer, player, guest) is picked from a menu; it is not a login.
- Never add a library or tool unasked; the human decides.

## Structure
docs/ project memory · bin/ checks · .agents/skills/ procedures

## Where to look
- docs/state.md: first, in every session
- docs/hard-rules.md: before you change any file
- docs/dev-environment.md: how to start the project
- docs/testing.md: before you say something works
- docs/architecture.md: before you add a module or change how parts connect
- docs/conventions.md: before you write code or commit
- docs/workflow.md: before you open a pull request or release
- docs/decisions.md: before you reopen a decision
- docs/specs/: the spec, before you build anything
- docs/ai-log.md: the human's own AI log; read it, never edit it
- .agents/skills/: procedures, one folder each; read the description at the top of each SKILL.md and follow the one that matches the task
