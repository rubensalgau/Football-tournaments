# Tournaments

Status: approved · Owner: Ruben

Mockup: docs/mockups/02-turnee.excalidraw · Route: /tournaments

## Goal

Anyone sees the tournaments and their format. The organizer can delete one.

## Out of scope

- Adding a tournament: see docs/specs/new-tournament.md.
- The "Deschide" button and the details screen: mockup only, for now.
- Standings and the knockout bracket.
- The data resets on reload.

## Behavior

- [ ] When the screen opens, then I see each tournament with its name, format
      (Campionat or Eliminatorii), number of teams, state and start date.
- [ ] Given I am the organizer, then each tournament has a "Șterge" button.
- [ ] Given I am a player or a guest, then there is no "Șterge" button.
- [ ] Given I am the organizer, when I press "Șterge", then the tournament
      disappears, together with its teams, players and matches.
- [ ] Given no tournaments are left, then I see "Nu există niciun turneu."

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
