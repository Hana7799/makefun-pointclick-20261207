// dialogue.js — speech bubbles with named speakers, typewriter reveal,
// and branching choices. NPCs remember: their lines read state.memory,
// so Bram, Noor and Miso answer differently after you have helped them.

export const SPEAKERS = {
  Wren: '#ffd34d', Bram: '#7ee0c2', Noor: '#ffb8d9', Miso: '#f5a83c',
  Gull: '#dbe4ef', Crab: '#ff9a7a', '': '#e8eef8',
};

export function say(s, speaker, text) {
  s.sayQueue.push({ speaker, text, color: SPEAKERS[speaker] ?? '#e8eef8', born: performance.now() });
  if (!s.dialogue) advance(s);
}

export function sayAll(s, lines) {
  lines.forEach(([speaker, text]) => say(s, speaker, text));
}

export function ask(s, speaker, text, choices) {
  s.sayQueue.push({ speaker, text, color: SPEAKERS[speaker] ?? '#e8eef8', choices, born: performance.now() });
  if (!s.dialogue) advance(s);
}

export function advance(s) {
  s.dialogue = s.sayQueue.shift() ?? null;
  if (s.dialogue) s.dialogue.born = performance.now();
  return s.dialogue;
}

// Characters revealed so far: fast typewriter, click to complete, click again.
export function revealedChars(line, now) {
  return Math.min(line.text.length, Math.floor((now - line.born) / 14));
}
export function isFullyRevealed(line, now) {
  return revealedChars(line, now) >= line.text.length;
}
export function completeReveal(line) { line.born = 0; }
