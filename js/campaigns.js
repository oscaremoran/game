// The two campaigns — what is left of them
//
// Vulcan and his opposite were seven stages each, fought a form at a time
// through Battles. That room went with the rest of the building and neither man
// is reachable now. What this file is still here for is small enough to be
// worth stating outright rather than leaving to be discovered: inferno.accent
// is the gold the school paints its panel with, and CAMPAIGNS.inferno is what
// STAGES holds on the very first frame, before any door has been chosen. The
// stage lists are the shape of that placeholder — nothing reads their health or
// their descriptions any more.
//
// The fourteen patterns are alive and are the whole of the engine's vocabulary:
// every wave in js/undae.js names one, and the code for all fourteen is in the
// engine. They are simply no longer listed here. PATTERNS existed so a custom
// boss builder could offer every form from one array, and there is no builder.
//
// Loaded as a plain script before the engine, so index.html still opens by
// double-clicking it — ES modules are blocked over file://. Everything here is
// content: no engine state, nothing that reads the canvas or the DOM.
(() => {
  "use strict";
  const C = (window.COLOSSEUM = window.COLOSSEUM || {});

  // ---- Campaigns ----
  // Two separate bosses, each with its own seven stages and its own final form.
  // hp = damage you must deal (via the blue zone) to clear the stage.
  const CAMPAIGNS = {
    inferno: {
      name: "Vulcan",
      sub: "the forge-god and his seven trials",
      accent: "#ff5a2b",
      stages: [
        { name: "Venator", key: "pursuer", hp: 45, desc: "stalks you, jabs & fans" },
        { name: "Vesuvius",key: "nova",    hp: 60, desc: "blooming rings with escape gaps" },
        { name: "Taurus",  key: "charger", hp: 55, desc: "telegraphs, then dashes" },
        { name: "Vortex",  key: "spiral",  hp: 50, desc: "a whirlwind that reverses its spin" },
        { name: "Ballista",key: "gatling", hp: 50, desc: "orbits, then locks on & focus-fires" },
        { name: "Testudo", key: "lattice", hp: 62, desc: "spinning ranks of darts" },
        { name: "Vulcan",  key: "hades",   hp: 84, desc: "final boss: curling forge-flames + volleys", final: true },
      ],
    },
    void: {
      name: "Nox",
      sub: "the goddess of night, closing in",
      accent: "#7b5cff",
      stages: [
        { name: "Parca",   key: "weaver",  hp: 45, desc: "sways across the top, firing paired shots" },
        { name: "Gemini",  key: "mirror",  hp: 55, desc: "shoots from itself and its reflection" },
        { name: "Sol",     key: "pulsar",  hp: 55, desc: "sits dead center, pulsing gapped rings" },
        { name: "Serpens", key: "serpent", hp: 55, desc: "a snaking stream that whips side to side" },
        { name: "Crux",    key: "cross",   hp: 55, desc: "two counter-rotating cross beams" },
        { name: "Legio",   key: "swarm",   hp: 60, desc: "light fire, but minions flood in" },
        { name: "Nox",     key: "void",    hp: 82, desc: "final boss: the arena implodes inward", final: true },
      ],
    },
  };

  Object.assign(C, { CAMPAIGNS });
})();
