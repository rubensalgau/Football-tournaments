# Matches

Status: approved · Owner: Ruben

Mockup: docs/mockups/07-meciuri.excalidraw · Route: /matches

## Goal

Anyone sees the matches of a tournament and their scores. The organizer
schedules matches and enters the scores.

## Out of scope

- Generating the matches automatically, for either format.
- Standings, the knockout bracket, extra time and penalties.
- Deleting a match or changing its teams or date.
- The data resets on reload.

## Behavior

- [ ] When I pick another tournament from the list, then I see only its matches.
- [ ] Each match shows the two teams, the date, the time and its state:
      "programat" without a score, "jucat" with one.
- [ ] Given I am the organizer, when I pick two teams, a date and a time and
      press "Programează", then the match appears in the list as "programat".
- [ ] When I pick the same team twice, then I see "Alege două echipe diferite."
      and nothing is added.
- [ ] When a team, the date or the time is missing, then I see "Completează
      echipele, data și ora." and nothing is added.
- [ ] Given I am the organizer, when I fill in both scores and press "Salvează
      scorul", then the match becomes "jucat".
- [ ] When a score is missing, negative or not a whole number, then I see
      "Scorul are două numere întregi, de la 0 în sus." and nothing changes.
- [ ] Given I am a player or a guest, then I see the scores, but neither the
      form nor the score fields.
- [ ] Given the tournament has no matches, then I see "Turneul nu are meciuri."

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
