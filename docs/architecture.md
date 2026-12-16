# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

There is no code yet: this is the agreed shape for the first version.

## Parts

- Front end only, a Vue 3 app in src/. The API and database come in semester 2.
- src/views/: one component per screen, each with its own route.
- src/components/: blocks that repeat on the screens (cards, forms, menu).
- src/router.js: the routes, with createWebHashHistory, so the addresses work
  on GitHub Pages.

## Screens

Built in Vue in the first version:

- Tournaments: the list of tournaments.
- Teams: add a team with a form, see the list, delete a team.
- Matches: schedule a match and enter its score.

Mockups only, for now: login, new tournament, tournament details, team
details, standings, match details, player profile.

## Roles

- Organizer: adds, changes and deletes.
- Player and guest: only look.

The role is picked from a menu. It changes what the screen shows; it does not
protect anything, because there is no login.

## How they connect

A view gives data to its components through props. A component never changes a
prop: it announces the change with an emit, and the view changes the data.

## Data

Arrays of objects (tournaments, teams, matches) held in ref, in memory. They
reset on reload.

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
