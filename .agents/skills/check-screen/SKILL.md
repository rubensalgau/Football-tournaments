---
name: check-screen
description: Walks the human through checking a built screen by hand, one Behavior line of its spec at a time, at 375 px and at 1280 px. Use when a screen is built and the human wants to check it, or asks what is left to try. A line ticked by the agent says that the human checked something they never saw.
---

# Checking a screen by hand

**Never tick a Behavior line the human has not tried.** Do not change the app
in this task: collect what is wrong first.

Copy this checklist into your reply and tick it as you go:

- [ ] 1. Read docs/specs/<screen>.md. No spec → say so and stop.
- [ ] 2. Ask the human to open the app as docs/dev-environment.md says, at
         375 px (F12, then Ctrl+Shift+M).
- [ ] 3. Take the next Behavior line without a tick. Say which role to enter
         with, what to press or type, and what should appear. One line at a
         time. Wait for the answer.
- [ ] 4. Did it work? Yes → change [ ] to [x] on that line. No → write down
         expected and seen; leave it without a tick. Unclear → ask again.
         Lines left → back to 3.
- [ ] 5. Ask for a look at 1280 px: anything cut off, covered or too wide?
         Yes → write it down.
- [ ] 6. Report: lines checked, lines that failed with expected and seen,
         lines not tried. Failures → propose the fix and wait for approval;
         after the fix, back to 3 for those lines.
- [ ] 7. End with what goes in "Verified by me" in docs/ai-log.md: only what
         the human tried and found.
