# Opening a tournament with a link

Status: draft · Owner: Ruben

Mockup: none yet · Routes: /join and /join/<link id>

## Goal

An organizer shares a tournament. A player opens it with the link and a 4 digit
code; a guest needs only the link, because a guest changes nothing.

## Out of scope

- Opening the link on another computer or after a reload, for a tournament
  added in the app: the data is only in the memory of one browser tab until
  the server exists.
- Real protection: the links and codes are in the browser, where they can be
  read. The server will check them.
- Changing the link or the code, and limiting the wrong tries.
- Keeping the link while a guest goes to log in: it has to be pasted again.

## Behavior

- [ ] Given I am a player or a guest who has opened nothing, then Tournaments,
      Teams and Matches show "Nu ai deschis niciun turneu." and no tournament.
- [ ] When I write a wrong link, then I see "Linkul nu duce la niciun turneu."
- [ ] Given I am a player, when I write a good link, then I am asked for the
      4 digit code.
- [ ] Given I am a player, when the code is wrong, then I see "Codul este
      greșit."; when it is right, then I see the teams and can join one.
- [ ] Given I am a guest, when I write a good link, then I see the tournament,
      without a code and without any button that changes it.
- [ ] When I open the address of a link, then the link is already filled in.
- [ ] Given I am a player, when I log out and in again, then the tournaments I
      opened are still there; another player does not see them.
- [ ] Given I am a guest, when I press "Ieși", then the next guest starts with
      no tournament.
- [ ] Given I am an organizer, when I open a link, then I see "Ca organizator,
      vezi doar turneele create de tine."

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
