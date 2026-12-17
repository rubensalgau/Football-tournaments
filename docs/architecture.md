# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

The first version is built: six screens, ten components.

## Parts

- Front end only, a Vue 3 app in src/. The API and database come in semester 2.
- src/views/: one component per screen, each with its own route.
- src/components/: blocks that repeat on the screens (cards, forms, menu).
- src/router.js: the routes, with createWebHashHistory, so the addresses work
  on GitHub Pages.

## Screens

Every screen has its mockup in docs/mockups/.

Built in Vue in the first version:

- Login: pick a role; organizer and player also log in with a test account.
- Tournaments: the user's tournaments, each with its format; for the organizer,
  also the link and the code.
- Join: open a tournament with its link and, for a player, the code.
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

- Organizer: adds, changes and deletes, only in the tournaments they created.
- Player: opens a tournament with a link and a code, then joins one team in it.
- Guest: opens a tournament with a link and only looks.

Guest needs no login. The accounts are four test accounts in src/accounts.js,
checked in the browser. This does not protect anything: the passwords, links and
codes can be read in the code of the page. The server will check them, in
semester 2.

The screens never show the whole list of tournaments: they ask myTournaments(),
in src/data.js, for the ones this user may see.

## How they connect

A view gives data to its components through props. A component never changes a
prop: it announces the change with an emit, and the view changes the data.

## Data

src/data.js holds the arrays of objects (tournaments, teams, players, matches),
the role, the user's e-mail, the tournaments opened with a link and the selected
tournament, each in a ref. The views import them, so a change
made on one screen is still there on the next one. A reload resets everything.
Teams and matches point to each other by id: tournamentId, homeId, awayId.

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
