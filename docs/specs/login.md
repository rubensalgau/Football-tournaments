# Login and role

Status: approved · Owner: Ruben

Mockup: docs/mockups/01-login.excalidraw · Route: /

## Goal

The user says how they enter the app: organizer, player or guest. The role
decides what they can do on the other screens.

## Out of scope

- Real accounts. The four test accounts are in src/accounts.js, which reaches
  every visitor's browser: anyone can read the passwords. The server will check
  them in semester 2.
- Staying logged in after a reload.
- No registration and no "Forgot password".
- No protected routes. Opening another screen directly means entering as guest.

## Behavior

- [ ] Given the login screen, when it opens, then I see three roles:
      Organizator (selected), Jucător and Vizitator.
- [ ] Given Vizitator is selected, then the e-mail and password fields are not
      on the page, and "Intră" opens the tournaments.
- [ ] Given Organizator or Jucător, when the e-mail has no @ and I press
      "Intră", then I see "Adresa nu pare un e-mail." and I stay on the page.
- [ ] When the e-mail has no account or the password is wrong, then I see
      "E-mailul sau parola este greșită." and I stay on the page.
- [ ] When the account is right but has the other role, then I see "Contul are
      alt rol. Alege rolul potrivit." and I stay on the page.
- [ ] When I press the eye next to the password, then I see the password; when
      I press it again, then it is hidden.
- [ ] Given a correct e-mail and password, when I press "Intră", then I am on
      the tournaments and the header shows my role.
- [ ] Given the two players, when I log in with the other e-mail, then I am
      another player; capitals do not matter in the e-mail.
- [ ] When I press "Ieși" in the header, then I am back on the login screen.

## Done when

- [ ] every behavior line has been checked, at 375 px and at 1280 px
