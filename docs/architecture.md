# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

The first version is built: five screens, eight components.

## Parts

- Front end only, a Vue 3 app in src/. The API and database come in semester 2.
- src/views/: one component per screen, each with its own route.
- src/components/: blocks that repeat on the screens (cards, forms, menu).
- src/router.js: the routes, with createWebHashHistory, so the addresses work
  on GitHub Pages.

## Screens

Every screen has its mockup in docs/mockups/.

Built in Vue in the first version:

- Login: pick a role; organizer and player also give an e-mail and a password.
- Tournaments: the list of tournaments, each with its format.
- New tournament: name, format and start date.
- Teams: add a team with a form, see the list, delete a team; a player joins or
  leaves a team.
- Matches: schedule a match and enter its score.

Mockups only, for now: tournament details, team details, match
details, standings, knockout bracket, player profile.

## Tournament formats

The organizer picks the format when creating a tournament: league (everyone
plays everyone, standings on points) or knockout (the loser is out).

## Roles

- Organizer: adds, changes and deletes.
- Player: looks, and joins one team in each tournament. Each e-mail is a
  different player.
- Guest: only looks.

Guest needs no login. Organizer and player go through the login form, but it
only checks that the fields look right. It does not protect anything: real
accounts come with the API, in semester 2.

## How they connect

A view gives data to its components through props. A component never changes a
prop: it announces the change with an emit, and the view changes the data.

## Data

src/data.js holds the arrays of objects (tournaments, teams, players, matches),
the role, the player's e-mail and the selected tournament, each in a ref. The views import them, so a change
made on one screen is still there on the next one. A reload resets everything.
Teams and matches point to each other by id: tournamentId, homeId, awayId.

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
