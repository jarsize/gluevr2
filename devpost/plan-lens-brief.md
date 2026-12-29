# GlueVR™ 2.0 plan-lens brief

SPECS Round 3, registered Dec 29, 2026 as xundo, solo.
Deadline Jan 25, 2027 at 5:00 PM ET, target submit Jan 24.
Round 3: https://learn-specs.devpost.com/
Rules: https://learn-specs.devpost.com/rules

## One line

GlueVR™ is a hands-free brick building guide for Spectacles. A step card sits beside your baseplate, a ghost brick at real size shows where the next colored block goes, and a pinch on Placed moves to the next step. Your hands stay on the bricks, not on a phone or a paper manual.

## Why this, why now

Round 2 proved the loop in a same-day sprint: two complete six-step builds, Rocket and House. It did not place. The winners led with a personal story, one complete loop with a payoff, countable proof of work, and limits stated up front.

2.0 goes deeper, not wider. Same idea, rebuilt new inside the Round 3 window, with the three things Round 2 lacked: progress that survives leaving, a close look at the exact joint, and one moment where a wrong brick gets caught and fixed.

## Maker note, John's words Dec 29, 2026

John said: "Bricks because it's the simplest building blocks. Keep your hands free. Feels good."

Shaped version, approved by John Dec 29, 2026:

I picked bricks because they are the simplest building blocks there are. No tools, no glue, just your hands and the next piece. That is exactly why the instructions should not take your hands away. A phone or a paper manual makes you stop, look down, find your place, then start again. GlueVR™ keeps the step beside the build and your hands free. It just feels good to build that way.

## The loop, start to finish

1. Pick a build. Rocket and House complete, Car and Bridge if time allows.
2. Step card beside the baseplate shows step number, piece color and size, and one short sentence.
3. Ghost brick at real size sits where the piece belongs.
4. Optional Inspect: the view moves to the authored eye offset for that joint, other ghosts hide, the mating sentence names what seats where. Return restores the exact prior view.
5. Optional orbit: drag in the central zone turns the ghost model, Turn 45 and Underside on the rails, zoom capped so the model never covers the card.
6. Pinch Placed. Progress saves. Double pinch cannot double-count a piece.
7. Leave and come back: Resume at step 3 of 6. The build is waiting where you left it.
8. Fix-it step: one authored step where the wrong piece or wrong seat is shown, spotted, and corrected before moving on. This is the payoff beat in the demo.
9. Finish screen: completed model, total steps, restart or pick another build.

## Honest limits, stated up front

- Lens Studio preview prototype. No public download yet.
- Pinch Placed stands in for recognition. GlueVR™ does not yet see your real bricks.
- The fix-it step is authored, not computer vision. It shows the correction flow a recognition version would drive.
- No shipping hardware claim. Built for Spectacles, shown in preview.

## Disclosure for Devpost

GlueVR™ entered Round 2 as a same-day build. This Round 3 project is a new build started Dec 29, 2026 inside the submission window. The idea returns, the Round 2 project is not resubmitted. A Dec 18, 2026 state prototype was planning and proof of concept only; its code is not copied into this project. Patterns were informed by studying other public SPECS entries.

## Scope order, cut from the bottom

1. Saved progress per build, resume label, corrupt-save protection, idempotent Placed.
2. Inspect joint with authored eye offset and mating sentence, Rocket and House first.
3. Orbit turntable with central drag hit zone, Turn 45, Underside, capped zoom.
4. One fix-it step with a clear before, spot, correct, continue beat.
5. Car and Bridge builds completed.
6. Cut-down human gluevr.com page with real UI video, no rainbow AI look.

## Demo video, under 2 minutes, real UI leading

- 0:00 Maker note over the real table and baseplate, one sentence.
- 0:10 Pick Rocket, step card and ghost brick appear beside the baseplate.
- 0:25 Place two pieces, pinch Placed each time.
- 0:40 Inspect the joint, mating sentence on screen, return to prior view.
- 0:55 Leave mid-build, come back, Resume at step 3 of 6.
- 1:10 Fix-it step: wrong seat spotted, corrected, continue.
- 1:35 Finish the build, completed model, limits line on screen.
- 1:50 Name, site, repo. End.

## Build milestones

- Dec 29 to Jan 3: fresh Lens Studio project and repo, devpost planning folder, saved progress working, build log started with dated screenshots.
- Jan 4: University of Scranton start. Light week, no milestone owed.
- Jan 8, 11:00 AM ET: Before It Ships session. Bring one question on inspect clarity.
- Jan 9 to 15: inspect and orbit wired, Rocket and House joint data authored.
- Jan 16 to 20: fix-it step, Car and Bridge if ahead, demo rehearsal takes.
- Jan 21, 11:00 AM ET: Will It Ship review with a near-final cut.
- Jan 22 to 24: final video, Devpost story, disclosure check, submit Jan 24.
- Jan 25, 5:00 PM ET: deadline. Nothing owed that day if Jan 24 holds.

## Risks

- Lens Studio and CLAD setup time on John's machine. Start setup before Jan 4.
- Authored joint data cost: eye offset plus sentence per piece. Rocket and House only if time tightens.
- Scranton first weeks eat evenings. Scope cuts above are pre-agreed, use them early.
- Demo clarity: ghost brick must read at video size. Test a phone-size export by Jan 20.

## First build session checklist

- Fresh project created inside the window, dated screenshot saved.
- New repo with devpost planning folder holding this brief.
- GuideState as pure state, scene code reads it, never the reverse.
- ProgressStore backed by persistent storage, key per build id.
- Build log entry number one written the same day.
