// puzzles.js — the seven-puzzle chain, solved from the story, never by
// combining everything with everything:
//   fish → cat → brass key → dark lantern (3 faults) → rope mends Noor's
//   sign → magnet fishes the cog · moonpetal feeds the crab → prism ·
//   Noor fills the oil can → cog + prism + oil + matches → light her,
//   then ring the tide bell (clapper earned by freeing the gull) home.

import { has, give, takeAway, note, setObjective } from './state.js';
import { say, sayAll, ask } from './dialogue.js';
import { sfx } from './audio.js';
import { ITEMS } from './story.js';

export function combine(s, a, b) {
  const pair = [a, b].sort().join('+');
  if (pair === 'magnet+rope') {
    takeAway(s, 'magnet'); takeAway(s, 'rope'); give(s, 'rope-magnet');
    s.selected = 'rope-magnet'; sfx.pickup();
    say(s, 'Wren', 'Magnet on a rope. A fishing rod for things that sank. The fountain cog does not stand a chance.');
    note(s, 'Magnet fishing', 'Tie the magnet to the rope and fish the brass cog out of the fountain.');
    return true;
  }
  say(s, 'Wren', `The ${ITEMS[a].name} and the ${ITEMS[b].name} have nothing to say to each other.`);
  sfx.denied();
  return false;
}

function bramTalk(s, api) {
  const m = s.memory.bram;
  if (!m.met) {
    m.met = true;
    sayAll(s, [
      ['Bram', 'Evening, Wren. Or is it? Hard to tell, with the great lantern out and the tide gone shy.'],
      ['Wren', 'The lens went dark at dusk, Bram. And the sea just… stopped. Like it is waiting for a signal.'],
      ['Bram', 'It is. Brinewick tide comes home to two sounds: the lantern lit, and the tide bell rung. We have neither.'],
    ]);
    note(s, 'Two sounds', 'The tide returns to a lit lantern and a rung tide bell. Bram keeps the bell\u2019s clapper safe.');
  }
  const choices = [
    { label: '“Why is the lantern out?”', run: () => {
      sayAll(s, [
        ['Bram', 'Keeper\u2019s logbook will tell you true. Brass key opens the lighthouse — and last I saw, Miso the cat was sleeping on it.'],
        ['Wren', 'On the key?'],
        ['Bram', 'On the rug over the key. Cats guard treasure by sitting on it. A silver fish from the crates might move her.'],
      ]);
      note(s, 'Miso guards the key', 'The brass lantern key is under the cottage rug, under Miso. Trade her a silver fish from the harbour crates.');
      setObjective(s, 'Trade Miso a silver fish for what she is sleeping on.');
    } },
    { label: '“About the tide bell…”', run: () => {
      m.askedTide += 1;
      if (s.flags.clapperIn) say(s, 'Bram', 'She has her voice back. Ring her when the lantern burns, Wren, and the sea will remember the way.');
      else if (has(s, 'clapper')) say(s, 'Bram', 'Fit the clapper, light the lantern, then ring. In that order, mind — the tide is particular.');
      else if (m.helpedGull) {
        give(s, 'clapper'); sfx.pickup();
        sayAll(s, [
          ['Bram', 'You freed my gull, so here — the bell\u2019s clapper. I took it down for safekeeping the night the lantern died.'],
          ['Wren', 'You kept the tide\u2019s voice in your coat pocket?'],
          ['Bram', 'Safest place in Brinewick. Fit it, light her, ring her home.'],
        ]);
        note(s, 'The bell\u2019s voice', 'Fit Bram\u2019s clapper to the tide bell, then ring it once the lantern is lit.');
      } else {
        say(s, 'Bram', 'Clapper\u2019s safe with me, and it stays safe until this harbour shows it can look after its own. That gull, for instance. Tangled since dusk, poor thing.');
      }
    } },
    { label: '“How is the fishing?”', run: () => {
      say(s, 'Bram', m.helpedGull
        ? 'Better since you freed that gull. She stole my sandwich yesterday. We are even, her and me.'
        : 'No tide, no fish worth the name. The crates hold the last of yesterday\u2019s silver.');
    } },
    { label: '“I\u2019ll light her again.”', run: () => {
      say(s, 'Bram', 'I believe you, keeper. You have your grandmother\u2019s stubborn chin.');
    } },
  ];
  choices.splice(3, 0, { label: '“Tell me about grandmother.”', run: () => {
    sayAll(s, [
      ['Bram', 'Elsie Wren rowed out in the storm of \u201989 with a lantern in her teeth. Came back with three sailors and a grudge against weather.'],
      ['Wren', 'She never told me that one.'],
      ['Bram', m.helpedGull
        ? 'She would have liked how you freed my gull, mind. Keepers look after small things first. That is the whole job.'
        : 'Keepers look after small things first, Wren. That gull, for instance. Then the big light follows.'],
    ]);
    note(s, 'Elsie Wren', 'Grandmother rowed into the storm of 1889 with a lantern in her teeth. Keepers look after small things first.');
  } });
  ask(s, 'Bram', 'Ask away, keeper. The harbour is not going anywhere. That is rather the problem.', choices);
}

function noorTalk(s) {
  const m = s.memory.noor;
  if (!m.met) {
    m.met = true;
    sayAll(s, [
      ['Noor', 'Wren! Come for lamp oil, or come to admire my sign? It hangs by one nail and all my dignity.'],
      ['Wren', 'The great lantern is out, Noor. The whole harbour is holding its breath.'],
      ['Noor', 'Then we shall fix it, you and I. But first — a stall with a crooked sign sells crooked oil. Harbour rules.'],
    ]);
  }
  const choices = [
    { label: '“I need lamp oil for the great lantern.”', run: () => {
      if (s.flags.oilFull) say(s, 'Noor', 'Your can is full to the brim, love. Go and wake the harbour.');
      else if (!has(s, 'oil-can')) say(s, 'Noor', 'Bring me the keeper\u2019s oil can from the cottage shelf and I will fill it. Empty hands carry no oil.');
      else if (!s.flags.signFixed) say(s, 'Noor', 'Mend my sign first — rope, a steady hand, two minutes. Then my best oil is yours, free. Noor remembers who helps.');
      else {
        s.flags.oilFull = true; sfx.pickup();
        sayAll(s, [
          ['Noor', 'There. Filled to the brim with my winter oil, the good stuff that burns blue at the edges.'],
          ['Wren', 'What do I owe you?'],
          ['Noor', 'A lit lantern and a returning tide. Pay me in harbour, keeper.'],
        ]);
        note(s, 'Oil, full', 'Noor filled the oil can. Pour it into the lantern-room tank.');
        setObjective(s, 'Carry the full oil can up to the lantern room.');
      }
    } },
    { label: '“About your sign…”', run: () => {
      say(s, 'Noor', s.flags.signFixed
        ? 'Straight as a plumb line. Customers keep stopping just to admire it. And the oil, of course.'
        : 'One nail, Wren. One. A length of harbour rope would set it right — there is a coil in Bram\u2019s rowboat doing nothing.');
      if (!s.flags.signFixed) note(s, 'Noor\u2019s sign', 'Mend Noor\u2019s crooked stall sign with the rope from the rowboat. She pays in oil and magnets.');
    } },
    { label: '“What is that glint in the fountain?”', run: () => {
      say(s, 'Noor', s.flags.cogTaken
        ? 'Was a brass cog, and you fished it like a professional. The lens gears will sing.'
        : 'A brass cog, sunk under the fountain grate last spring. Iron, mind — a magnet on a rope would fish it out dry-sleeved.');
    } },
    { label: '“How did you learn oil?”', run: () => {
      sayAll(s, [
        ['Noor', 'My mother pressed olives in a country with too much sun. I came here for the rain and stayed for a ferryman with a kind beard.'],
        ['Wren', 'Bram?'],
        ['Noor', s.flags.signFixed
          ? 'Hush. And thank you again for the sign — a straight sign, a full can, a lit lantern. We are a harbour again.'
          : 'Hush. Mend my sign and I may tell you the rest over winter oil.'],
      ]);
      note(s, 'Noor\u2019s story', 'Noor learned oil from her mother, came for the rain, stayed for a ferryman. She pays kindness in full.');
    } },
    { label: '“The moonpetals are beautiful.”', run: () => {
      say(s, 'Noor', s.flags.petalTaken
        ? 'One missing, I notice. For the crab, I hope, and not for a hat. Though it would suit you.'
        : 'They open for the moon and smell of butter. The old mural in the tide cave says the gatekeeper crab dreams of them.');
    } },
  ];
  ask(s, 'Noor', 'Well, keeper? Oil, gossip, or a small favour repaid?', choices);
}

function misoTalk(s) {
  const m = s.memory.miso;
  m.petted += 1;
  if (m.fed) {
    sfx.purr();
    say(s, 'Miso', m.petted > 2
      ? 'Mrrp. (Translation: the key is yours, the rug is mine, we understand each other.)'
      : 'Purr purr. (Translation: best fish. Best keeper. Key is under the rug.)');
  } else {
    sfx.meow();
    sayAll(s, [
      ['Miso', 'Mrrrow.'],
      ['Wren', 'You are sleeping on something, aren\u2019t you? Something brass. Something key-shaped.'],
      ['Miso', 'Mrrp. (Translation: bring fish, then we negotiate.)'],
    ]);
  }
}

export function interact(s, spot, verb, api) {
  const id = spot.id;
  const item = s.selected;
  const look = verb === 'look';
  const talk = verb === 'talk';

  // Item used on a hotspot: the story-logical combinations.
  if (item && verb === 'use') {
    if (id === 'miso' && item === 'fish') {
      takeAway(s, 'fish'); s.flags.catFed = true; s.memory.miso.fed = true; sfx.purr();
      sayAll(s, [
        ['Wren', 'One silver fish, Your Majesty. In exchange for the rug.'],
        ['Miso', 'Mrrp!'],
        ['Wren', 'And there it is — the brass lantern key, warm and slightly sat upon.'],
      ]);
      note(s, 'The brass key', 'Miso traded the rug for a fish. The brass key under it opens the lighthouse door.');
      setObjective(s, 'Unlock the lighthouse door with the brass key.');
      return;
    }
    if (id === 'stall-sign' && (item === 'rope')) {
      takeAway(s, 'rope'); s.flags.signFixed = true; s.memory.noor.mendedSign = true; sfx.gear();
      give(s, 'magnet'); give(s, 'rope');
      sayAll(s, [
        ['Wren', 'Rope through the bracket, one good knot… there. Straight as a plumb line.'],
        ['Noor', 'Beautiful! Noor remembers who helps. Take my horseshoe magnet and a spare cord to tie it with — and bring me that oil can when you are ready.'],
      ]);
      note(s, 'Noor pays her debts', 'Sign mended. Noor gave a horseshoe magnet and will fill the oil can free.');
      setObjective(s, 'Fish the fountain cog with a magnet on a rope; get the oil can filled.');
      return;
    }
    if (id === 'fountain' && item === 'rope-magnet') {
      if (s.flags.cogTaken) { say(s, 'Wren', 'Only coins and wishes left down there.'); return; }
      s.flags.cogTaken = true; give(s, 'cog'); sfx.splash(); setTimeout(() => sfx.pickup(), 250);
      sayAll(s, [
        ['Wren', 'Down goes the magnet… clink. Got you, little cog. Twelve teeth, one chipped — the lens gear\u2019s missing heart.'],
        ['Noor', 'Dry sleeves! I taught her that.'],
      ]);
      note(s, 'The brass cog', 'Fished from the fountain. It belongs in the lantern-room gear housing.');
      return;
    }
    if (id === 'crab' && item === 'moonpetal') {
      takeAway(s, 'moonpetal'); s.flags.crabFed = true; sfx.chime();
      sayAll(s, [
        ['Wren', 'Gatekeeper, the mural says you dream of moonpetals. This one opened tonight.'],
        ['Crab', 'Clack… clack-clack!'],
        ['Wren', 'He is doing a little sideways dance. And — he has stepped aside from the star pool.'],
      ]);
      note(s, 'The gatekeeper fed', 'The crab dances aside. The fallen-star prism in the pool is yours to take.');
      setObjective(s, 'Take the fallen-star prism from the star pool.');
      return;
    }
    if (id === 'lighthouse-door' && item === 'brass-key') return unlockDoor(s, api);
    if (id === 'oil-tank' && item === 'oil-can') {
      if (!s.flags.oilFull) { say(s, 'Wren', 'The can is empty. Noor fills oil cans — especially for people who mend signs.'); sfx.denied(); return; }
      s.flags.oilIn = true; s.flags.oilFull = false; sfx.splash();
      say(s, 'Wren', 'Glug, glug, glug. The gauge needle climbs like it remembers being useful. Oil: done.');
      checkFaults(s);
      return;
    }
    if (id === 'gear-housing' && item === 'cog') {
      takeAway(s, 'cog'); s.flags.cogIn = true; sfx.gear();
      say(s, 'Wren', 'Twelve teeth, seated home. The gears mesh like they were never apart. Cog: done.');
      checkFaults(s);
      return;
    }
    if ((id === 'great-lens' || id === 'wick') && item === 'prism') {
      takeAway(s, 'prism'); s.flags.prismIn = true; sfx.chime();
      say(s, 'Wren', 'The fallen star seats into the lens with a sound like a held breath released. Prism: done.');
      checkFaults(s);
      return;
    }
    if (id === 'wick' && item === 'matches') return lightLantern(s, api);
    if (id === 'tide-bell' && item === 'clapper') {
      takeAway(s, 'clapper'); s.flags.clapperIn = true; sfx.bell();
      say(s, 'Wren', 'The clapper seats with a soft, promising thunk. The bell has her voice back — now she needs a reason to sing.');
      note(s, 'Bell ready', 'Clapper fitted. Ring the tide bell once the lantern is lit.');
      return;
    }
    if (id === 'pigeons' && item === 'crumbs') {
      takeAway(s, 'crumbs');
      if (s.flags.pigeonsFed) { say(s, 'Wren', 'The pigeons approve. The seaglass was the treasure; the rest is applause.'); return; }
      s.flags.pigeonsFed = true; give(s, 'seaglass'); sfx.chime();
      sayAll(s, [
        ['Wren', 'Crumbs, citizens. One at a time — oh. Oh! You were sitting on something green.'],
        ['Noor', 'Seaglass! Fifty years the sea spent sanding that. Pigeons guard the square\u2019s treasure, keeper.'],
        ['Wren', 'A seaglass charm, warm from pigeon. Brinewick pays its kind people in strange coin.'],
      ]);
      note(s, 'Pigeon-patron', 'Fed the Clock Square pigeons crumbs from the breadbox. They were sitting on a seaglass charm.');
      return;
    }
    if (item === 'seaglass' && (id === 'bram' || id === 'noor' || id === 'miso' || id === 'crab')) {
      say(s, { bram: 'Bram', noor: 'Noor', miso: 'Miso', crab: 'Crab' }[id],
        id === 'bram' ? 'Seaglass. Elsie carried one every night she kept the light. Luck, she called it. Earned luck.'
        : id === 'noor' ? 'Hold it to the lantern when she burns, love. Green fire. Trust Noor.'
        : id === 'miso' ? 'Mrrp. (Translation: shiny. Mine? No? Then it is yours, keeper.)'
        : 'Clack. (Translation: the sea\u2019s own jewel. The gatekeeper approves.)');
      return;
    }
    if (id === 'bram' && item === 'fish') {
      s.memory.bram.gaveFish = true;
      say(s, 'Bram', 'Keep it, keeper. That fish has a cat\u2019s name on it, and Miso does not forgive.');
      return;
    }
    say(s, 'Wren', `Using the ${ITEMS[item].name} on the ${spot.name} achieves nothing but a good story.`);
    sfx.denied();
    return;
  }

  switch (id) {
    case 'bram': return talk || verb === 'use' ? bramTalk(s, api)
      : say(s, 'Wren', 'Bram, ferryman of forty years, beard like sea-foam, pocket full of harbour secrets.');
    case 'noor': return talk || verb === 'use' ? noorTalk(s)
      : say(s, 'Wren', 'Noor sells the best lamp oil in Brinewick and remembers every kindness at full price.');
    case 'miso': return misoTalk(s);
    case 'crates':
      if (look) return say(s, 'Wren', 'Yesterday\u2019s silver fish, packed in ice and optimism.');
      if (!s.flags.fishTaken) {
        s.flags.fishTaken = true; give(s, 'fish'); sfx.pickup();
        say(s, 'Wren', 'One silver fish, still flapping. Miso would commit crimes for this.');
        setObjective(s, 'Take the silver fish to Miso in the cottage.');
      } else say(s, 'Wren', 'The rest of the catch is spoken for. One fish was the plan.');
      return;
    case 'gull':
      if (s.flags.gullFreed) { sfx.gull(); return say(s, 'Gull', 'Kree! (Translation: freedom tastes like stolen sandwiches.)'); }
      if (look) return say(s, 'Wren', 'A gull tangled in fishing net, glaring at the world. Bram feeds her every morning.');
      s.flags.gullFreed = true; s.memory.bram.helpedGull = true; sfx.gull();
      sayAll(s, [
        ['Wren', 'Hold still… one loop, two loops… there. Fly, you menace.'],
        ['Gull', 'Kree-kree!'],
        ['Bram', 'Ha! She likes you. Ask me about the tide bell now, keeper — you have earned the harbour\u2019s trust.'],
      ]);
      note(s, 'The gull freed', 'Bram saw it. He will trust you with the tide bell\u2019s clapper now.');
      return;
    case 'rowboat':
      if (look) return say(s, 'Wren', 'Bram\u2019s rowboat, the Patient Heron. She has ferried half of Brinewick and one very surprised sheep.');
      if (!s.flags.ropeTaken) {
        s.flags.ropeTaken = true; give(s, 'rope'); sfx.pickup();
        say(s, 'Wren', 'A coil of good harbour rope. Fixes signs, fishes cogs, ties boats.');
      } else say(s, 'Wren', 'The Heron rests. No tide to row on, yet.');
      return;
    case 'tide-bell':
      if (look) return say(s, 'Wren', s.flags.clapperIn
        ? 'The tide bell, voice restored, waiting for lantern-light.'
        : 'The great tide bell — and no clapper. She cannot sing like this. Bram will know where it is.');
      if (!s.flags.clapperIn) { sfx.denied(); return say(s, 'Wren', 'A dull, empty thunk. No clapper, no voice, no tide.'); }
      if (!s.flags.lit) { sfx.bell(); return say(s, 'Bram', 'Not yet, keeper! Light first, then ring — the tide follows the lantern home.'); }
      return ringBell(s, api);
    case 'lighthouse-door':
      if (s.flags.doorOpen) return api.gotoRoom('lantern', 180, 548);
      if (has(s, 'brass-key')) return unlockDoor(s, api);
      sfx.denied();
      return say(s, 'Wren', 'Locked. The keeper\u2019s brass key opens it — wherever Miso is sleeping on it.');
    case 'cottage-path': return api.gotoRoom('cottage', 1080, 548);
    case 'square-sign': return api.gotoRoom('square', 150, 548);
    case 'cave-mouth': return api.gotoRoom('cave', 170, 548);
    case 'lantern-post': return say(s, 'Wren', 'A harbour lantern, doing its small best. The great one above us owes it an apology.');
    case 'sea': return say(s, 'Wren', s.flags.lit
      ? 'The sea is moving again, slow and pleased with itself, following the light home.'
      : 'The sea lies flat and silver, holding its breath. No tide has ever waited this politely.');

    case 'rug':
      if (s.flags.catFed && !s.flags.keyTaken) {
        s.flags.keyTaken = true; give(s, 'brass-key'); sfx.pickup();
        say(s, 'Wren', 'The brass lantern key. Lighthouse, here I come.');
        setObjective(s, 'Unlock the lighthouse door on the harbour.');
      } else if (!s.flags.catFed) say(s, 'Wren', 'Something hard is under this rug, and something furry is on top of it. Fish first.');
      else say(s, 'Wren', 'Just a rug now. Miso has reclaimed it, obviously.');
      return;
    case 'stove': return say(s, 'Wren', 'The stove ticks and glows. Grandmother said a keeper\u2019s cottage should always smell of woodsmoke and tea.');
    case 'mantel':
      if (!s.flags.matchesTaken) {
        s.flags.matchesTaken = true; give(s, 'matches'); sfx.pickup();
        say(s, 'Wren', 'Matches, dry as a sermon. One good strike is all a lantern asks.');
      } else say(s, 'Wren', 'A candle, a shell, and grandmother\u2019s portrait glaring at the weather.');
      return;
    case 'shelf':
      if (!s.flags.oilCanTaken) {
        s.flags.oilCanTaken = true; give(s, 'oil-can'); sfx.pickup();
        say(s, 'Wren', 'The keeper\u2019s oil can. Empty — Noor at Clock Square fills these.');
        note(s, 'The oil can', 'Take the empty oil can to Noor in Clock Square. She fills it for sign-menders.');
      } else say(s, 'Wren', 'Pickles, preserves, and a jar labelled simply: DO NOT. Noted.');
      return;
    case 'bookshelf':
      note(s, 'Keepers before', 'Logbooks back to 1887. Every keeper wrote the same first line: “The tide comes home to light and bell.”');
      return say(s, 'Wren', 'Logbooks back to 1887. Every keeper begins the same way: “The tide comes home to light and bell.”');
    case 'window': return say(s, 'Wren', s.flags.lit
      ? 'The great lantern sweeps the harbour again. Every window in Brinewick is lit in answer.'
      : 'The harbour below, the dark lighthouse above it. My whole job, in one window.');
    case 'table':
      if (!s.flags.spoonTaken) {
        s.flags.spoonTaken = true; give(s, 'spoon'); sfx.pickup();
        say(s, 'Wren', 'The bent spoon. Grandmother pried paint tins with it for forty years. A tool, if you squint.');
      } else say(s, 'Wren', 'A harbour chart, a cold mug, and my name doodled in the margin. Keeper\u2019s desk.');
      return;
    case 'clock': return say(s, 'Wren', 'Stopped at 11:47 — the minute the lantern went out. Even the clocks are waiting.');
    case 'cottage-door': return api.gotoRoom('dock', 190, 548);

    case 'stall': return noorTalk(s);
    case 'stall-sign':
      return say(s, 'Wren', s.flags.signFixed
        ? 'Straight and proud. Noor\u2019s oil has never looked more trustworthy.'
        : 'Hanging by one nail. A coil of harbour rope would set it right — Bram\u2019s rowboat has one.');
    case 'fountain':
      if (s.flags.cogTaken) return say(s, 'Wren', 'Coins, wishes, and one very smug statue of a keeper.');
      return say(s, 'Wren', 'Something brass glints under the grate — a cog! Too deep for sleeves. A magnet on a rope would fish it out.');
    case 'clocktower': return say(s, 'Wren', s.flags.lit
      ? 'The clocktower runs again, hands chasing midnight like it owes them money.'
      : 'The clocktower stopped at 11:47 with every other clock in Brinewick. Lantern-out o\u2019clock.');
    case 'noticeboard':
      note(s, 'Notices', '“LOST: one tide. Answers to bell.” · “Miso: reward, dead or alive (the fish).” · “Noor\u2019s oil: now with straight sign (soon).”');
      return say(s, 'Wren', '“LOST: one tide. Answers to bell.” Someone has drawn the sea with a question mark. Fair.');
    case 'planter':
      if (!s.flags.petalTaken) {
        s.flags.petalTaken = true; give(s, 'moonpetal'); sfx.pickup();
        sayAll(s, [
          ['Wren', 'One moonpetal, with permission assumed and gratitude intended.'],
          ['Noor', 'I saw that, keeper. For the crab, I hope.'],
        ]);
        note(s, 'Moonpetal', 'The cave mural says the gatekeeper crab dreams of moonpetals.');
      } else say(s, 'Wren', 'The rest of the moonpetals glow on, unbothered. One was the plan.');
      return;
    case 'barrels': return say(s, 'Wren', 'Barrels of Noor\u2019s winter oil. It burns blue at the edges and smells of pine.');
    case 'square-exit': return api.gotoRoom('dock', 1120, 548);
    case 'pigeons': return say(s, 'Wren', 'Clock-square pigeons, unbothered by the missing tide. One is asleep standing up. Respect.');

    case 'crab':
      if (s.flags.crabFed) return say(s, 'Crab', 'Clack-clack. (Translation: gatekeeper off duty. The star is yours.)');
      if (talk || verb === 'use') {
        return sayAll(s, [
          ['Crab', 'Clack. Clack-clack.'],
          ['Wren', 'The gatekeeper crab, guarding the star pool. The mural says he dreams of moonpetals.'],
        ]);
      }
      return say(s, 'Wren', 'A crab the size of a dinner plate, claws raised like a tiny, furious harbourmaster.');
    case 'pool': case 'prism-glint':
      if (s.flags.prismTaken) return say(s, 'Wren', 'The star pool, quiet now, holding only moonlight and small silver fish.');
      if (!s.flags.crabFed) { sfx.denied(); return say(s, 'Wren', 'The prism glints in the pool — and the gatekeeper crab clicks a warning. Feed him first: moonpetal, per the mural.'); }
      s.flags.prismTaken = true; give(s, 'prism'); sfx.chime();
      say(s, 'Wren', 'The fallen-star prism, cold as river glass, splitting the cave-light into a private rainbow.');
      note(s, 'The prism', 'Seat the fallen-star prism in the great lens.');
      setObjective(s, 'Carry the prism up to the lantern room.');
      return;
    case 'mural':
      note(s, 'The tide mural', '“When the tide sleeps: feed the gatekeeper a moonpetal, take the fallen star, ring the tide home.”');
      return say(s, 'Wren', 'A century-old mural: moonpetal, crab, fallen star, bell. “Feed the gatekeeper, take the star, ring the tide home.” The keepers left instructions in pictures.');
    case 'crystals': return say(s, 'Wren', 'Singing crystals. Hum near them and they harmonise, a third below. The cave is showing off.');
    case 'cave-petals': return say(s, 'Wren', 'Wild moonpetals, glowing for no one. The planter ones in the square are Noor\u2019s pride — and closer to hand.');
    case 'tide-gate': return say(s, 'Wren', 'The tide gate: iron bars between the cave and the sleeping sea. When the tide returns, it will sing through here.');
    case 'cave-exit': return api.gotoRoom('dock', 1040, 548);

    case 'great-lens':
      if (s.flags.lit) return say(s, 'Wren', 'She burns. The great lens throws my grandmother\u2019s light across the whole harbour.');
      return say(s, 'Wren', s.flags.prismIn
        ? 'Prism seated. The lens waits for oil, gears and flame.'
        : 'The great lens, dark. A prism-shaped socket gapes in its heart — the fallen star belongs there.');
    case 'gear-housing':
      return say(s, 'Wren', s.flags.cogIn || s.flags.lit
        ? 'Gears meshed and turning, slow as a heartbeat.'
        : 'The gear housing, open. One cog missing — brass, twelve teeth. Something like it glints in the Clock Square fountain.');
    case 'oil-tank':
      return say(s, 'Wren', s.flags.oilIn || s.flags.lit
        ? 'Oil tank full, gauge needle high. She is ready to burn.'
        : 'The oil tank gauge reads EMPTY in accusing red. Noor fills oil cans in Clock Square.');
    case 'crank':
      if (s.flags.lit) { sfx.gear(); return say(s, 'Wren', 'The crank turns the lens in its slow sweep. Ships will read it like a sentence.'); }
      sfx.denied();
      return say(s, 'Wren', 'The rotation crank will not budge without its cog. Gears first, glory later.');
    case 'logbook':
      if (!s.flags.readLogbook) {
        s.flags.readLogbook = true;
        note(s, 'Three faults', 'Logbook, last entry: “Oil spent. Cog lost to the fountain grate. Prism fallen to the tide cave. Light her, then ring.”');
        setObjective(s, 'Fix the three faults: oil, cog, prism — then light the wick.');
        return sayAll(s, [
          ['Wren', 'Grandmother\u2019s last entry: “Oil spent. Cog lost to the fountain grate. Prism fallen to the tide cave.”'],
          ['Wren', '“Light her, then ring the tide home. — E. Wren, keeper.” She knew. She left me a list.'],
        ]);
      }
      return say(s, 'Wren', '“Oil spent. Cog in the fountain. Prism in the cave. Light her, then ring.” On it, grandmother.');
    case 'lantern-window': return say(s, 'Wren', 'All of Brinewick below: harbour, square, cottage, cave mouth. Everyone waiting on one light. Mine.');
    case 'wick':
      if (s.flags.lit) return say(s, 'Wren', 'The great wick burns steady and blue-edged. Noor\u2019s winter oil, as promised.');
      if (has(s, 'matches')) return lightLantern(s, api);
      return say(s, 'Wren', 'The great wick, dry and ready. It wants oil below, a prism above, gears turning — and a match. Matches live on the cottage mantel.');
    case 'lantern-door': return api.gotoRoom('dock', 950, 548);

    // ---- v3 lore hotspots: every room rewards a second look ----
    case 'moon': return say(s, 'Wren', s.flags.lit
      ? 'The moon and the lantern, two keepers on one shift. The sea follows us both home.'
      : 'A full harbour moon, doing the lantern\u2019s job badly and for free. Hold on, old girl. Help is coming.');
    case 'moored-boats': return say(s, 'Wren', 'Fishing boats asleep on a sea that will not move. Their lanterns are lit, though. Brinewick waits together.');
    case 'tidepools': return say(s, 'Wren', 'Tide pools in the planks: one crab, two snails, and a whole reflected moon. Small seas, still working.');
    case 'portrait':
      note(s, 'Elsie Wren', 'Grandmother\u2019s portrait glares at the weather. Under it, her hand: \u201cSmall things first, then the light.\u201d');
      return say(s, 'Wren', 'Grandmother, glaring at the weather as usual. Her hand under the frame: \u201cSmall things first, then the light.\u201d On it.');
    case 'breadbox':
      if (!s.flags.crumbsTaken) {
        s.flags.crumbsTaken = true; give(s, 'crumbs'); sfx.pickup();
        say(s, 'Wren', 'Yesterday\u2019s crust, crumbled into my pocket. Clock Square pigeons would riot for these — and pigeons sit on treasure.');
      } else say(s, 'Wren', 'Empty but for crumbs of crumbs. The pigeons have had their tribute.');
      return;
    case 'kettle': return say(s, 'Wren', 'The kettle sings a third below the stove\u2019s tick. Grandmother timed her tea by it. Keeper\u2019s music.');
    case 'statue':
      note(s, 'First keeper', 'Statue of the first keeper, 1887. The plaque: \u201cShe lit the light; the tide did the rest.\u201d');
      return say(s, 'Wren', 'The first keeper, cast in bronze, lantern raised. \u201cShe lit the light; the tide did the rest.\u201d No pressure, then.');
    case 'bunting': return say(s, 'Wren', s.flags.lit
      ? 'Festival bunting over a lit square. Someone is already planning the tide-home party. Noor, probably.'
      : 'Festival bunting, hung for a tide festival with no tide. Brinewick decorates first and despairs later.');
    case 'square-lamps': return say(s, 'Wren', 'Square lamps, each one Noor\u2019s oil, each one lit. A hundred small arguments against the dark.');
    case 'fossil':
      note(s, 'Fossil', 'A fossil fish in the cave wall, older than the harbour, older than the tide\u2019s name. It waited. So can we.');
      return say(s, 'Wren', 'A fossil fish, curled in stone older than Brinewick. It waited a million years for its sea. Ours is one bell away.');
    case 'stalactites': return say(s, 'Wren', 'Stalactites dripping in slow time — one drop per held breath. The cave keeps its own clock, and it never stopped.');
    case 'rock-pools': return say(s, 'Wren', 'Rock pools glowing faintly green, each with its own tiny weather. The cave\u2019s lanterns, lit by nobody.');
    case 'tool-bench': return say(s, 'Wren', 'Grandmother\u2019s tool bench: wrenches in size order, one bent spoon\u2019s empty hook, and a rag that smells of oil and competence.');
    case 'spare-lenses': return say(s, 'Wren', 'Spare lens panes, wrapped in sailcloth. Keepers plan for storms the way cats plan for naps: thoroughly.');
    case 'sea-charts':
      note(s, 'Sea charts', 'Charts pinned by Elsie: every rock, wreck and safe water for twenty miles, annotated in pencil and spite.');
      return say(s, 'Wren', 'Sea charts in grandmother\u2019s pencil: \u201crock here\u201d, \u201cwreck, respect it\u201d, \u201csafe water, tell Bram\u201d. Twenty miles of care.');
    default:
      return say(s, 'Wren', `The ${spot.name}. Brinewick keeps its secrets in plain sight.`);
  }
}

function unlockDoor(s, api) {
  s.flags.doorOpen = true; sfx.unlock();
  say(s, 'Wren', 'The brass key turns like it never left. Up we go, grandmother.');
  setObjective(s, 'Climb to the lantern room and read the logbook.');
  setTimeout(() => api.gotoRoom('lantern', 180, 548), 900);
}

function checkFaults(s) {
  const done = [s.flags.oilIn, s.flags.cogIn, s.flags.prismIn].filter(Boolean).length;
  if (done === 3) {
    setObjective(s, 'All three faults fixed. Light the great wick with a match.');
    say(s, 'Wren', 'Oil, cog, prism — all three. Now, grandmother, we light her.');
  } else {
    setObjective(s, `Fix the lantern: ${done} of 3 faults mended (oil, cog, prism).`);
  }
}

function lightLantern(s, api) {
  const missing = [];
  if (!s.flags.oilIn) missing.push('oil in the tank');
  if (!s.flags.cogIn) missing.push('the cog in the gears');
  if (!s.flags.prismIn) missing.push('the prism in the lens');
  if (missing.length) {
    sfx.denied();
    say(s, 'Wren', `Not yet — she still needs ${missing.join(', ')}. A keeper lights a ready lantern, not a hopeful one.`);
    return;
  }
  s.flags.lit = true; sfx.flame(); setTimeout(() => sfx.chime(), 500);
  sayAll(s, [
    ['Wren', 'One match. One breath. Come on, old girl…'],
    ['Wren', 'SHE BURNS. The lens takes the flame and throws it across the whole sleeping sea!'],
    ['Bram', '(from below) WREN! That is the light! Now the bell, keeper — ring the tide home!'],
  ]);
  note(s, 'She burns', 'The great lantern is lit. Ring the tide bell on the harbour to call the tide home.');
  setObjective(s, 'Ring the tide bell on the harbour.');
  api.onLit?.();
}

function ringBell(s, api) {
  s.flags.bellRung = true; s.ended = true; sfx.bell();
  setTimeout(() => sfx.bell(), 1400);
  setTimeout(() => sfx.splash(), 2200);
  sayAll(s, [
    ['Wren', 'For the harbour. For grandmother. For the tide — come home.'],
    ['Bram', 'Listen to her sing! And there — there is the water, remembering the way!'],
    ['Noor', 'The tide! The lantern! Brinewick is awake, and my sign is straight. A perfect night.'],
  ]);
  setObjective(s, 'The tide is home. Brinewick sleeps safe tonight.');
  api.onEnding?.();
}
