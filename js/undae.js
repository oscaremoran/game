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
//   hp       how much of him there is. The school's Venator is 70.
//   spd      how fast his legs are. 1 is ordinary. 0.8 is slow, 1.6 is trouble.
//   rate     how fast his hand is. 1 is ordinary. Below 1 is slower.
//   arm      OPTIONAL. One of the twelve armaturae, layered over the pattern:
//              eques  thraex  murmillo  hoplomachus  secutor   retiarius
//              dimachaerus  provocator  scissor  sagittarius  bestiarius
//              andabata
//            Leave it off for an unarmed form, which fights the pattern plain.
//   minions  OPTIONAL true. Red blobs fade in, hunt briefly and fade out.
//   depth    OPTIONAL number, 0 upward. Nudges how hard the pattern leans.
//   final    OPTIONAL true. He radiates — the arena lights up around him. For
//            the last thing in a lap, and nothing else.
//   crowd    OPTIONAL array of up to FOUR men, each { key, arm, hp, spd, rate }.
//            When it is present the entry above is ignored except for `name`,
//            `minions` and `final`.
//
// ---- What these nine are ----
//
// A steady ramp: every wave is meant to be harder than the one before it, with
// no breathers written in. The legs and the hands climb the whole way down the
// file, and the men arrive in greater numbers as they go.
//
// Two things are worth knowing before you retune any of it.
//
// A crowd is NOT a bigger version of one man. Total incoming grows as the
// SQUARE ROOT of the crowd — two men put out about 1.4 patterns' worth between
// them, four about 2 — so four men are not four times a wave. What makes a
// crowd hard is that only ONE of them is ever marked by the eye. The rest are
// pure incoming fire you have no answer to until the marked man goes down and
// the eye moves on. So a crowd's difficulty lives in the number of men, not in
// their health, and their health should be LOW: it is the queue that hurts.
//
// And this is lap one only. Laps two and up are this file scaled — health by
// 1.35 a lap, legs and hands more gently and capped — so write these for a man
// who has never seen them, and let the loop do the cruelty.
//
// All twelve armaturae appear across the nine. The crowds are where most of
// them live, which is the only way to fit twelve arms into nine waves.
(() => {
  "use strict";
  const C = (window.COLOSSEUM = window.COLOSSEUM || {});

  const UNDAE = [
    // I — The horseman opened the games in Rome, so he opens them here. Light,
    // quick, and throwing slowly enough that a first-timer can watch a shot
    // leave his hand and still be somewhere else when it arrives.
    { name: "Eques", key: "pursuer", arm: "eques",
      hp: 90, spd: 0.90, rate: 0.75, depth: 0 },

    // II — The sica bends. Everything he throws hooks around the dodge you
    // already committed to, which is the first thing this building teaches that
    // the school did not: moving is not the same as moving correctly.
    { name: "Thraex", key: "serpent", arm: "thraex",
      hp: 130, spd: 0.95, rate: 0.85, depth: 0 },

    // III — The first crowd, and deliberately early: the eye marking one man
    // while the other keeps throwing is the whole idea of the mode, and leaving
    // it until wave six would be leaving it too late. Both are slow and neither
    // is thick — it is the arithmetic that is new here, not the pressure. The
    // murmillo's shield side gives nothing, so he has to be gone round; the
    // hoplomachus thrusts from range, so he cannot be.
    { name: "Murmillo & Hoplomachus", key: "cross",
      hp: 100, spd: 0.95, rate: 0.80,
      crowd: [
        { key: "lattice", arm: "murmillo",    hp: 100, spd: 0.90, rate: 0.80 },
        { key: "cross",   arm: "hoplomachus", hp: 100, spd: 1.00, rate: 0.80 },
      ] },

    // IV — One man again, but twice the man, and the beasts are out with him.
    // The minions hunt rather than shoot, which means for the first time there
    // is something on the sand that follows you into the eye — the safe ground
    // stops being safe by standing still.
    { name: "Bestiarius", key: "nova", arm: "bestiarius",
      hp: 230, spd: 0.95, rate: 0.95, minions: true, depth: 1 },

    // V — Three of the house, and thin. The chaser never stops, the two-sword
    // man arrives twice for every once, and the crescent hooks wide — none of
    // them is a problem alone and all three are, because two of them are always
    // unanswerable while the third is being put down.
    { name: "Secutor, Dimachaerus & Scissor", key: "charger",
      hp: 105, spd: 1.00, rate: 0.85,
      crowd: [
        { key: "charger", arm: "secutor",     hp: 105, spd: 1.10, rate: 0.85 },
        { key: "mirror",  arm: "dimachaerus", hp: 105, spd: 0.95, rate: 0.85 },
        { key: "spiral",  arm: "scissor",     hp: 105, spd: 1.00, rate: 0.90 },
      ] },

    // VI — The archer. Everything aimed, and there is always more of it. After
    // three men at once, one man who simply will not stop throwing — the first
    // wave that is won by reading the gaps rather than by out-manoeuvring
    // anybody.
    { name: "Sagittarius", key: "gatling", arm: "sagittarius",
      hp: 300, spd: 1.00, rate: 1.15, depth: 1 },

    // VII — The net and the breastplate. The retiarius snares your legs instead
    // of drawing blood, which is worse: it is the provocator behind him who
    // makes you pay for standing still, and he takes far longer to put down
    // than anything so far. The eye marks the netter first, and the armoured
    // man is what you are left holding.
    { name: "Retiarius & Provocator", key: "weaver",
      hp: 190, spd: 1.05, rate: 1.05, depth: 2,
      crowd: [
        { key: "weaver",  arm: "retiarius",  hp: 190, spd: 1.10, rate: 1.05 },
        { key: "lattice", arm: "provocator", hp: 270, spd: 0.95, rate: 1.00 },
      ] },

    // VIII — Fought blind in a closed helm, so the crowd puts the lights out
    // for you as well. One man, on purpose: the dark is the wave, and a crowd
    // in it would be a coin toss rather than a fight. The beasts are back,
    // because something you cannot see hunting you is the entire point of him.
    { name: "Andabata", key: "pulsar", arm: "andabata",
      hp: 340, spd: 1.10, rate: 1.15, minions: true, depth: 2 },

    // IX — Four of them, on the forge-god's own pattern, and the end of the
    // lap. The queue is the weapon: by the time the eye reaches the fourth of
    // them you will have been under three men's fire for a minute. Clear it and
    // the waves come round again, harder, from the horseman.
    { name: "Secutor, Sagittarius, Dimachaerus & Retiarius", key: "hades", final: true,
      hp: 150, spd: 1.15, rate: 1.00, depth: 3,
      crowd: [
        { key: "charger", arm: "secutor",     hp: 150, spd: 1.25, rate: 0.95 },
        { key: "gatling", arm: "sagittarius", hp: 150, spd: 1.00, rate: 1.10 },
        { key: "mirror",  arm: "dimachaerus", hp: 150, spd: 1.10, rate: 1.00 },
        { key: "weaver",  arm: "retiarius",   hp: 150, spd: 1.15, rate: 1.00 },
      ] },
  ];

  Object.assign(C, { UNDAE });
})();
