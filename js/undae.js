// Undae — the waves of the main event
//
// This file is the main mode. Everything the Colosseum throws at you is one of
// the entries below, fought in the order they are written, and nothing else
// decides what comes out onto the sand. Add a wave, and it is in the game.
//
// Loaded as a plain script before the engine, so index.html still opens by
// double-clicking it — ES modules are blocked over file://. Everything here is
// content: no engine state, nothing that reads the canvas or the DOM.
//
// ---- What a wave is ----
//
// One entry is one man, or up to four of them, and the run moves to the next
// entry when the sand is clear. The fields:
//
//   name     the line under MUNUS in the corner. Name him something.
//   key      HOW he throws. One of the fourteen patterns:
//              pursuer  charger  gatling  spiral  cross   nova     swarm
//              serpent  weaver   lattice  mirror  pulsar  hades    void
//   hp       how much of him there is. The school's Venator is 70; a man who
//            takes a while is 200; the last thing in a run is 400 and up.
//   spd      how fast his legs are. 1 is ordinary. 0.8 is slow, 1.6 is trouble.
//   rate     how fast his hand is. 1 is ordinary. Below 1 is slower.
//   arm      OPTIONAL. One of the twelve armaturae, layered over the pattern:
//              eques  thraex  murmillo  hoplomachus  secutor   retiarius
//              dimachaerus  provocator  scissor  sagittarius  bestiarius
//              andabata
//            Leave it off for an unarmed form, which fights the pattern plain.
//   minions  OPTIONAL true. Red blobs fade in, hunt briefly and fade out.
//   depth    OPTIONAL number, 0 upward. Nudges how hard the pattern leans.
//   crowd    OPTIONAL array of up to FOUR men, each { key, arm, hp, spd, rate }.
//            When it is present the entry above is ignored except for `name`.
//            The sand is rationed — four men do not throw four patterns' worth,
//            they throw about two — so a crowd is a different problem, not a
//            multiplied one. Only ONE of them is ever marked by the eye; put
//            him down and it moves to the next.
//
// ---- Writing them ----
//
// The run is played straight through from the top, so the order IS the
// difficulty curve. Open on something a person can read, put the first real
// spike three or four in, and give them a breath after it. Nothing here is
// balanced for you: these six are a starting shape, meant to be replaced by
// whatever you actually want the machine to be.
(() => {
  "use strict";
  const C = (window.COLOSSEUM = window.COLOSSEUM || {});

  const UNDAE = [
    // Something to walk into. One man, slow hand, no armatura — the same shape
    // the school ended on, so a man coming out of the Ludus recognises it.
    { name: "Tiro", key: "pursuer", hp: 90, spd: 0.9, rate: 0.8, depth: 0 },

    // Faster, and he closes. The first one that punishes standing still.
    { name: "Secutor", key: "charger", hp: 120, spd: 1.15, rate: 0.95,
      arm: "secutor", depth: 0 },

    // A wall rather than a chase. Read the gaps and walk through them.
    { name: "Sagittarius", key: "gatling", hp: 150, spd: 0.85, rate: 1.1,
      arm: "sagittarius", depth: 1 },

    // Two at once, and only one of them is being watched. The first real spike.
    { name: "The Pair", key: "spiral", hp: 130, spd: 1, rate: 0.9,
      crowd: [
        { key: "spiral",  arm: "thraex",   hp: 130, spd: 1.05, rate: 0.9 },
        { key: "pursuer", arm: "murmillo", hp: 130, spd: 0.95, rate: 0.85 },
      ] },

    // The breath after it. One man, big, slow, and the beasts are out.
    { name: "Bestiarius", key: "nova", hp: 220, spd: 0.8, rate: 0.85,
      arm: "bestiarius", minions: true, depth: 1 },

    // The thing at the end. Nets, and a hand that does not stop.
    { name: "Retiarius", key: "weaver", hp: 320, spd: 1.2, rate: 1.15,
      arm: "retiarius", depth: 2 },
  ];

  Object.assign(C, { UNDAE });
})();
