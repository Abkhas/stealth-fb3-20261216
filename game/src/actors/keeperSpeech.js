// Short speech bubbles that name the cause of every keeper state change.
export function say(k, text, kind = 'search', timer = 2.4) {
  k.speech = { text, timer, kind, born: 0 };
}

export function updateSpeech(k, dt) {
  if (!k.speech) return;
  k.speech.timer -= dt;
  k.speech.born += dt;
  if (k.speech.timer <= 0) k.speech = null;
}

export const SPEECH = {
  rounds: 'All quiet.',
  heard: '? Footsteps',
  saw: '! There!',
  hunt: '! Stop, thief!',
  lost: '? Where...',
  calm: 'Just the tide.',
  lure: '? What was that?',
  bell: '! The bell!',
};
