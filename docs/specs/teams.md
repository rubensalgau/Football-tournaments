# Teams

Status: approved · Owner: Ruben

Mockup: docs/mockups/05-echipe.excalidraw · Route: /teams

## Goal

Anyone sees the teams of a tournament. The organizer adds and deletes them.

## Out of scope

- The players of a team and their number: the team details screen comes later.
- Renaming a team.
- The data resets on reload.

## Behavior

- [ ] When I pick another tournament from the list, then I see only its teams.
- [ ] Given I am the organizer, when I write a name and press "Adaugă", then
      the team appears in the list and the field is empty again.
- [ ] When I press "Adaugă" with an empty name, then I see "Scrie numele
      echipei." and nothing is added.
- [ ] When the tournament already has a team with that name, in capitals or
      not, then I see "Există deja o echipă cu acest nume." and nothing is
      added.
- [ ] Given I am the organizer, when I press "Șterge" on a team without
      matches, then it disappears from the list.
- [ ] When I press "Șterge" on a team that has matches, then I see "Echipa are
      meciuri și nu poate fi ștearsă." and it stays.
- [ ] Given I am a player or a guest, then I see neither the form nor "Șterge".
- [ ] Given the tournament has no teams, then I see "Turneul nu are echipe."

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
