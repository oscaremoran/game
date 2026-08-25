# The road to 1.0

What this is: the ordering, and the argument for the ordering. Not a wish list —
every phase below is here because the one before it makes it worth doing, and
the whole thing is pointed at one outcome:

**A stranger opens a link on a phone, is taught the game by the game, plays a
run, gets on the board, and puts another credit in.**

That sentence is the definition of done. Everything that does not serve it is
not on this road, and there is a list at the bottom of what that rules out.

---

## Phase I — The school stops lying

The school is the first five minutes of a stranger's session, and shipping
publicly means the sessions are strangers'. Right now it ends by promising a
building that was demolished.

**The last card in Part IV names three rooms that do not exist.**
`js/ludus.js`, the `finish` step: *"After this: 24 fighters to climb past, a
library of built fights, and a desk that will take bets on other people's
bouts."* The ladder, the Library and the Sponsio desk all went out with
`b36f4c5`. This is the last thing the machine says before it hands somebody the
game, and it is a lie in three parts. It should name what is actually through
that door: the main event, the board, and what a credit buys.

**The school teaches four things and the main event is built on a fifth.**
Wave III — `Murmillo & Hoplomachus` — is the third thing a new player ever
meets, and it is the first crowd. Two men on the sand, the emperor's eye marking
exactly one of them, and the other one's fire unanswerable until the first goes
down. `js/undae.js` says outright that this is *the whole idea of the mode* and
that putting it at wave six would be leaving it too late. Nothing in the school
mentions it. A player arrives at the single most important mechanic in the game
having been taught the opposite — that the man you are draining is the man
shooting at you.

Fix it in the school, not in the wave. Either a fifth lesson (two men, the eye
moving between them, nothing else going on) or a crowd card inside Part IV.
The fifth lesson is the honest version: Part IV is currently *"same opponent, no
more instructions,"* which is a good last lesson and should stay one.

**Three more things arrive unannounced.** Minions at wave IV — something on the
sand that follows you into the blue circle, which quietly retires the one piece
of ground the school taught you was safe. The armaturae, layered over every
single wave, twelve of them, never named. And the blind helm at wave VIII,
which puts the lights out. Not all three need a lesson. All three need to not be
the first time the player has heard of them.

**Also here, because it is the same file and the same problem:** the stale
headers. `js/campaigns.js` still opens by explaining that `PATTERNS` exists *"so
the custom boss builder can offer every form"* — there is no builder.
`js/armaturae.js` closes on a paragraph about what the Sponsio desk sells —
there is no desk. The code in both files is live and correct; only the framing
is wrong, and these are otherwise the best-documented files in the repo.

---

## Phase II — The laps become content

`lapScale` (in `index.html`) multiplies health by 1.35, legs and hands more
gently, and stops there. Lap five is lap one with bigger numbers: the same nine
men, in the same order, in the same arms, forever. The scaling is right — the
file header argues correctly that health is what lengthens a lap and that legs
and hands past a point stop being read and start being unfair — but scaling was
only ever half the answer.

An arcade run has to keep surprising, and there are three ways to do it, cheap
to dear:

1. **Rotate the order.** Lap two opens on the archer, not the horseman. Costs
   almost nothing and immediately breaks the memorised run.
2. **Swap the arms.** The pattern stays, the armatura changes — a `pursuer`
   fought as a Thraex bends where the horseman's shots flew straight. Twelve
   arms over fourteen patterns is a very large table for very little code, and
   `js/undae.js` is already built to express exactly this.
3. **Waves that only exist past lap one.** Wave X and up, written into the same
   file, appended on later laps.

Do 1 and 2 first; they are the same commit's worth of work and they change the
mode. 3 is content and content can always be added.

**And decide what the run's ending is.** `winGame` is currently unreachable in
the main event — `nextStage` routes the last wave to `nextLap` and the waves
come round again with no ceiling. That is arcade-correct and it should stay, but
an endless run with no stated milestone gives a player nothing to be aiming at
except the number. Name a lap. *Ten laps and the games are yours* — something
the board can record next to the score.

---

## Phase III — The machine while nobody is playing

The loop already says what is missing. `index.html`, in `step`: *"The title sits
over an empty arena. The attract bout that used to run behind it was two ladder
men fighting, and the ladder went with the rest of the building."*

Every other thing a cabinet does, this one now does. It takes money. It counts
down at you. It keeps five names. The one thing it does not do is sell itself
while nobody is touching it — and the front panel is a static list over a black
square.

What it needs: a bout running behind the panel (two waves out of `UNDAE` put on
the sand against each other, or a scripted demo), and the panel cycling between
the mode list, the top five off `hsLoad()`, and a HOW TO PLAY card. Almost all
of it is machinery that already exists — `buildLap`, `startGame`, `hsLoad`,
`buildPips`.

This comes third and not first on purpose. Attract mode's whole job is to sell
the game to somebody standing in front of it. Sell it after Phases I and II have
made it worth being sold.

---

## Phase IV — Ship it

The build is a single `index.html` and a folder of plain scripts that opens by
double-clicking, deliberately — no modules, no build step, no server. Publishing
it is copying the folder somewhere. That is a real advantage and it should
survive to 1.0. What it still needs:

**The shared link.** No `og:` tags, no description, no `theme-color`. A link to
this in a group chat currently unfurls as nothing. The favicon is already
inline and already argued for; the rest is the same twenty minutes' work.

**The retina pass.** The canvas has a fixed 720×720 backing store scaled by CSS
to `min(92vw, 92vh, 720px)`. On every phone made in the last decade that is an
upscale, and this is a game whose entire readability rests on telling a red
bullet from a gold one at speed. Back the canvas at device pixel ratio.

**A real hour on a real phone.** The pad and the sand-as-thumbstick are both
built and both thought through. Neither has been proven against wave IX — four
men, minions, and a HUD — on a screen five inches wide. Safe-area insets too.

**Audio on iOS.** `resumeAudio` exists and is wired to the coin slot. Verify it
actually unlocks on first touch on a real iPhone, because the failure mode is a
silent game that nobody reports.

**The frame budget.** Confirm four men plus minions plus the blind helm holds
its frame rate on a mid-range phone. The loop is already hardened — a bad frame
costs a frame, not the session — but hardened is not the same as fast.

**One stale key.** `dodger_difficulty` is the last thing in the build still
carrying the game's old name; `ludus_passed`, `ludus_credits` and `ludus_scores`
are all correct. Migrate it or leave it, but decide.

---

## Phase V — 1.0

1.0 is the sentence at the top, demonstrated: a stranger, a phone, a link, a
run, three letters on the board, and a second credit. When somebody who has
never seen this can do all six without being told anything by a human being,
it is done.

---

## Not on this road

**The building stays demolished.** The ladder of 24, the Library, the concourse,
the stalls, the Sponsio desk, the custom boss builder — all of it went out in
`b36f4c5` and none of it comes back before 1.0. The machine is three doors
(the school, the main event, the board) and it ships as three doors. Everything
above is depth inside them.

The only work those rooms get is the work in Phase I: deleting the last few
places where the build still talks about them as though they were there.
