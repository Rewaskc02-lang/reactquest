// Each voice sweeps from one pitch to another and fades out before it stops.
const cues = {
  click: [[0, 0.085, 550, 210, 'triangle', 0.25]],
  correct: [[0, 0.12, 290, 580, 'triangle', 0.36], [0.11, 0.21, 520, 970, 'sine', 0.42]],
  miss: [[0, 0.19, 195, 85, 'sawtooth', 0.18], [0.17, 0.12, 130, 67, 'triangle', 0.32]],
  finish: [[0, 0.12, 330, 415, 'triangle', 0.3], [0.11, 0.14, 415, 523, 'triangle', 0.32], [0.23, 0.3, 523, 784, 'triangle', 0.35]],
  duck: [[0, 0.19, 420, 205, 'sawtooth', 0.19], [0.22, 0.18, 475, 250, 'sawtooth', 0.19]],
  sproing: [[0, 0.09, 180, 630, 'triangle', 0.42], [0.08, 0.11, 630, 300, 'triangle', 0.35], [0.18, 0.15, 290, 395, 'sine', 0.3]],
  trombone: [[0, 0.19, 246, 180, 'sawtooth', 0.17], [0.18, 0.3, 185, 75, 'sawtooth', 0.18]],
};

let audioContext;
let output;

export function silenceSounds() {
  if (audioContext && output) {
    output.disconnect();
    output = null;
  }
}

export function playSound(cue) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  try {
    audioContext ||= new AudioContext();
    if (audioContext.state !== 'running') audioContext.resume().catch(() => {});
    // A new cue replaces the previous one so rapid clicks cannot stack up.
    silenceSounds();
    output = audioContext.createGain();
    output.gain.value = 0.2;
    output.connect(audioContext.destination);

    for (const [offset, duration, pitch, endPitch, waveform, level] of cues[cue]) {
      const start = audioContext.currentTime + offset;
      const end = start + duration;
      const oscillator = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      oscillator.type = waveform;
      oscillator.frequency.setValueAtTime(pitch, start);
      oscillator.frequency.exponentialRampToValueAtTime(endPitch, end);
      envelope.gain.setValueAtTime(0.001, start);
      envelope.gain.exponentialRampToValueAtTime(level, start + 0.015);
      envelope.gain.exponentialRampToValueAtTime(0.001, end);
      oscillator.connect(envelope);
      envelope.connect(output);
      oscillator.start(start);
      oscillator.stop(end);
    }
  } catch {
    // Sound is optional in browsers that block audio.
  }
}
