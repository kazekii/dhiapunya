let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  try {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Abaikan jika browser membatasi Web Audio API.
  }
}

export function playGameSound(
  kind: 'correct' | 'wrong' | 'click' | 'spin' | 'win',
  enabled: boolean
): void {
  if (!enabled) return;

  if (kind === 'correct') {
    playTone(523.25, 0.14, 'sine', 0.08, 0);
    playTone(659.25, 0.18, 'sine', 0.08, 0.09);
  } else if (kind === 'wrong') {
    playTone(280, 0.16, 'triangle', 0.06, 0);
    playTone(230, 0.2, 'triangle', 0.05, 0.1);
  } else if (kind === 'click') {
    playTone(440, 0.07, 'sine', 0.05, 0);
  } else if (kind === 'spin') {
    playTone(392, 0.08, 'sine', 0.06, 0);
    playTone(493.88, 0.08, 'sine', 0.06, 0.07);
    playTone(587.33, 0.1, 'sine', 0.06, 0.14);
  } else if (kind === 'win') {
    playTone(523.25, 0.15, 'sine', 0.08, 0);
    playTone(659.25, 0.15, 'sine', 0.08, 0.11);
    playTone(783.99, 0.18, 'sine', 0.09, 0.22);
    playTone(1046.5, 0.3, 'sine', 0.09, 0.34);
  }
}
