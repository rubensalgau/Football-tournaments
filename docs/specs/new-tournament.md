# New tournament

Status: approved · Owner: Ruben

Mockup: docs/mockups/03-turneu-nou.excalidraw · Route: /tournaments/new

## Goal

The organizer adds a tournament and picks its format: league (Campionat) or
knockout (Eliminatorii).

## Out of scope

- The number of teams, which is in the mockup: the app counts the teams added
  on the Teams screen.
- Changing a tournament after it is saved.
- Generating the matches from the format.
- Changing the state by itself: a new tournament is always "urmează".
- The data resets on reload.

## Behavior

- [ ] Given I am the organizer, when I press "Turneu nou" on the tournaments,
      then I see the form, with Campionat selected.
- [ ] Given I am a player or a guest, then there is no "Turneu nou" button,
      and at /tournaments/new I see "Doar organizatorul poate adăuga un turneu."
- [ ] When the name is empty and I press "Salvează", then I see "Scrie numele
      turneului."
- [ ] When one of my tournaments already has that name, in capitals or not, then I see
      "Există deja un turneu cu acest nume."
- [ ] When the date is empty, then I see "Alege data de început."
- [ ] When the date is before today, then I see "Data de început nu poate fi în
      trecut."
- [ ] Given a name, a format and a date, when I press "Salvează", then I am on
      the tournaments and the new one is there, with its format and 0 teams.
- [ ] Given I have just added a tournament, then it has a link and a 4 digit code.
- [ ] Given I have just added a tournament, when I open Teams, then it is
      already selected.
- [ ] When I press "Anulează", then I am on the tournaments and nothing is added.

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
