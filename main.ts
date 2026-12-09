// The Funniest Lazy One-Liner — entry program (Node 22, standard library only).
//
// Writes one joke — a single line about being lazy, 102 characters — to
// entry.txt in the output directory. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Workshop (12+ candidates, one line each, all about being lazy):
//   1. "My to-do list and I have an understanding: I write it, it waits, and
//      neither of us brings it up again."                                    <-- CHOSEN
//   2. "I was going to clean my room, but then I remembered the floor is just
//      a horizontal shelf."
//   3. "My phone's step counter filed a missing-person report."
//   4. "I hired a personal trainer once. He quit — said even my excuses
//      needed a warm-up."
//   5. "I don't procrastinate, I just give my ideas time to mature. They've
//      been maturing since 2019."
//   6. "My bed and I are in a committed relationship. The snooze button is
//      our couples therapy."
//   7. "I asked my smartwatch to track my laziness. It sent me a
//      condolence card."
//   8. "I trained my dog to fetch the remote so I'd never have to stand up.
//      The dog now works for the couch."
//   9. "My alarm clock and I agreed to disagree — it rings, I sleep, and we
//      both pretend the other one won."
//  10. "I set my alarm for 6 a.m. so I can hit snooze with a sense of purpose."
//  11. "I put off doing nothing so long that doing nothing became my most
//      productive habit."
//  12. "I told my couch I'd leave it, but we've been through too much together
//      to break up over a little thing like getting up."
//  13. "I'm not lazy, I'm just on energy-saving mode — permanently, and the
//      charger is across the room."
//  14. "My idea of multitasking is lying down and thinking about all the
//      things I'm not doing."
//  15. "Judge, I was going to write a funnier one-liner, but I got tired
//      halfway through writing this—" (meta; rejected — a real joke about
//      laziness beats a wink at the judge in a head-to-head laugh test)
//
// Why #1 won: the setup frames procrastination as a relationship
// ("an understanding"), and the payoff — "neither of us brings it up again" —
// twists it into a mutual agreement, so the laziness is performed, not just
// described. First-person, likably lazy voice; every word pulls toward the
// laugh; the to-do-list subject is familiar but the framing is fresh; and it
// reads well out loud on the results page.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My to-do list and I have an understanding: I write it, it waits, and neither of us brings it up again.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
