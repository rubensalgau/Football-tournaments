# Tournaments

Status: approved · Owner: Ruben

Mockup: docs/mockups/02-turnee.excalidraw · Route: /tournaments

## Goal

Each user sees their tournaments: an organizer the ones they created, a player or
a guest the ones opened with a link. The organizer can delete one.

## Out of scope

- Adding a tournament: see docs/specs/new-tournament.md.
- Opening a tournament with a link: see docs/specs/join-tournament.md.
- The "Deschide" button and the details screen: mockup only, for now.
- Standings and the knockout bracket.
- The data resets on reload.

## Behavior

- [ ] Given two organizers, then each one sees only the tournaments they created.
- [ ] Given I am the organizer, then each tournament shows its link, its 4 digit
      code and "Copiază linkul"; a player or a guest does not see them.
- [ ] When the screen opens, then I see each of my tournaments with its name, format
      (Campionat or Eliminatorii), number of teams, state and start date.
- [ ] Given I am the organizer, then each tournament has a "Șterge" button.
- [ ] Given I am a player or a guest, then there is no "Șterge" button.
- [ ] Given I am the organizer, when I press "Șterge", then the tournament
      disappears, together with its teams, players and matches.
- [ ] Given I am the organizer and no tournaments are left, then I see "Nu ai
      niciun turneu." and a link to create one.

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
