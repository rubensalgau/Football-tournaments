# Teams

Status: approved · Owner: Ruben

Mockup: docs/mockups/05-echipe.excalidraw · Route: /teams

## Goal

Anyone sees the teams of a tournament. The organizer adds and deletes them.
A player joins one of them.

## Out of scope

- The names or e-mails of the players: only their number is shown.
- The organizer approving or removing a player.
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
- [ ] Each team shows how many players it has.
- [ ] Given I am a player without a team in this tournament, when I press
      "Înscrie-te", then the team shows "Echipa ta", its number grows by one and
      the other teams have no "Înscrie-te".
- [ ] Given I am in a team, when I pick another tournament, then I can join a
      team there too.
- [ ] Given I am in a team, when I press "Părăsește", then I can join again.
- [ ] Given a player has joined, when I log in with another e-mail, then I am not
      in that team, but it still counts the first player.
- [ ] Given the organizer deletes my team, then I can join another one.
- [ ] Given I am a guest or the organizer, then there is no "Înscrie-te".
- [ ] Given I am a player or a guest, then I see neither the form nor "Șterge".
- [ ] Given the tournament has no teams, then I see "Turneul nu are echipe."

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
