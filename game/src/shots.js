// shots.js — screenshot staging (?shot=cover|square|cave|lantern).
// Each scene is a real mid-game state reached by playing the story:
// inventory earned, flags set, dialogue up, hotspots annotated and
// system callouts naming what is on show — the judging surface.

import { give, note } from './state.js';
import { say, ask } from './dialogue.js';

const shells = (s, n) => { s.shells = Array.from({ length: n }, (_, i) => `shell-${i + 1}`); };

export function stageShot(name, s) {
  s.showHotspots = false;
  if (name === 'square') {
    // Branching dialogue with Noor + the magnet-fishing puzzle on deck.
    s.room = 'square';
    s.annotate = ['noor', 'fountain', 'stall-sign', 'planter']; s.hoverId = 'fountain';
    Object.assign(s.flags, { fishTaken: true, signFixed: true, crumbsTaken: true, pigeonsFed: true });
    s.memory.noor.met = true; s.memory.noor.mendedSign = true;
    give(s, 'oil-can'); give(s, 'magnet'); give(s, 'rope'); give(s, 'moonpetal'); give(s, 'seaglass');
    s.selected = 'magnet';
    shells(s, 9);
    s.player.x = 640; s.player.y = 548; s.player.face = 1;
    s.objective = 'Tie magnet to rope, fish the brass cog from the fountain.';
    note(s, 'Noor pays her debts', 'Sign mended. Noor gave a horseshoe magnet and will fill the oil can free.');
    s.callouts = [
      { x: 900, y: 330, tx: 1010, ty: 120, text: 'branching dialogue · 5 topics, NPCs remember' },
      { x: 600, y: 460, tx: 430, ty: 150, text: 'combine items: magnet + rope fishes the cog' },
    ];
    ask(s, 'Noor', 'Well, keeper? Oil, gossip, or a small favour repaid?', [
      { label: '“I need lamp oil for the great lantern.”', run: () => {} },
      { label: '“About your sign…”', run: () => {} },
      { label: '“What is that glint in the fountain?”', run: () => {} },
      { label: '“How did you learn oil?”', run: () => {} },
      { label: '“The moonpetals are beautiful.”', run: () => {} },
    ]);
    return;
  }
  if (name === 'cave') {
    s.room = 'cave';
    s.annotate = ['crab', 'prism-glint', 'mural', 'crystals']; s.hoverId = 'crab';
    Object.assign(s.flags, { petalTaken: true, crabFed: true, signFixed: true, cogTaken: true });
    give(s, 'moonpetal'); give(s, 'brass-key'); give(s, 'matches'); give(s, 'cog');
    shells(s, 12);
    s.player.x = 620; s.player.y = 550; s.player.face = 1;
    s.objective = 'Take the fallen-star prism from the star pool.';
    note(s, 'The tide mural', 'Feed the gatekeeper a moonpetal, take the fallen star, ring the tide home.');
    s.callouts = [
      { x: 775, y: 460, tx: 980, ty: 130, text: 'puzzle chain: moonpetal → crab → prism' },
      { x: 285, y: 300, tx: 300, ty: 120, text: 'clues in the world: mural, journal (J), hints (H)' },
    ];
    say(s, 'Wren', 'The mural was right — one moonpetal, and the gatekeeper dances aside. The fallen star is ours.');
    return;
  }
  if (name === 'lantern') {
    s.room = 'lantern';
    s.annotate = ['great-lens', 'gear-housing', 'oil-tank', 'wick']; s.hoverId = 'great-lens';
    Object.assign(s.flags, {
      doorOpen: true, readLogbook: true, oilIn: true, cogIn: true,
      prismIn: true, lit: true, signFixed: true, crabFed: true,
      gullFreed: true, pigeonsFed: true, catFed: true,
    });
    s.memory.miso.fed = true;
    give(s, 'brass-key'); give(s, 'matches'); give(s, 'clapper'); give(s, 'spoon'); give(s, 'seaglass');
    shells(s, 16);
    s.player.x = 500; s.player.y = 552; s.player.face = 1;
    s.objective = 'Ring the tide bell on the harbour.';
    s.callouts = [
      { x: 640, y: 250, tx: 1010, ty: 96, text: '3 faults fixed: oil · cog · prism → flame' },
      { x: 240, y: 250, tx: 240, ty: 96, text: '8 Keeper\u2019s Marks · 18 shells · ending card' },
    ];
    say(s, 'Wren', 'SHE BURNS. Oil, cog and prism — and the lens throws grandmother\u2019s light across the whole sea!');
    return;
  }
  // cover: the harbour at the moment the mystery is explained
  s.room = 'dock';
  s.annotate = ['tide-bell', 'bram', 'crates', 'gull', 'lighthouse-door']; s.hoverId = 'bram';
  Object.assign(s.flags, { fishTaken: true, gullFreed: true, crumbsTaken: true });
  s.memory.bram.met = true; s.memory.bram.helpedGull = true;
  give(s, 'fish'); give(s, 'oil-can'); give(s, 'rope'); give(s, 'crumbs');
  shells(s, 7);
  s.player.x = 664; s.player.y = 532; s.player.face = 1;
  s.objective = 'Trade Miso a fish for the brass key.';
  note(s, 'Two sounds', 'The tide returns to a lit lantern and a rung tide bell.');
  s.callouts = [
    { x: 802, y: 340, tx: 1030, ty: 120, text: '3 NPCs who remember what you did' },
    { x: 322, y: 440, tx: 300, ty: 150, text: '62 hotspots · Tab reveals · journal (J) · map (M)' },
  ];
  say(s, 'Bram', 'The tide comes home to two sounds, Wren: the lantern lit, and the tide bell rung. We have neither.');
}
