# Login and role

Status: approved · Owner: Ruben

Mockup: docs/mockups/01-login.excalidraw · Route: /

## Goal

The user says how they enter the app: organizer, player or guest. The role
decides what they can do on the other screens.

## Out of scope

- No real accounts: any e-mail and password in the right format get in.
- The password is not kept or sent anywhere. A player's e-mail is kept in
  memory, until "Ieși" or a reload, to know which player it is.
- The password is not checked against the e-mail: whoever writes an e-mail
  enters as that player.
- No registration and no "Forgot password".
- No protected routes. Opening another screen directly means entering as guest.

## Behavior

- [ ] Given the login screen, when it opens, then I see three roles:
      Organizator (selected), Jucător and Vizitator.
- [ ] Given Vizitator is selected, then the e-mail and password fields are not
      on the page, and "Intră" opens the tournaments.
- [ ] Given Organizator or Jucător, when the e-mail has no @ and I press
      "Intră", then I see "Adresa nu pare un e-mail." and I stay on the page.
- [ ] Given Organizator or Jucător, when the password has fewer than 8
      characters and I press "Intră", then I see "Parola are cel puțin 8
      caractere." and I stay on the page.
- [ ] When I press the eye next to the password, then I see the password; when
      I press it again, then it is hidden.
- [ ] Given a correct e-mail and password, when I press "Intră", then I am on
      the tournaments and the header shows my role.
- [ ] Given Jucător, when I log in with another e-mail, then I am another player;
      capitals do not matter.
- [ ] When I press "Ieși" in the header, then I am back on the login screen.

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
