let ctx: AudioContext | null = null;

/** Paper noise: soft hiss with random crackle, like fibers rubbing together. */
function paper(ac: BaseAudioContext, seconds: number) {
  const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * seconds), ac.sampleRate);
  const data = buffer.getChannelData(0);
  let crackle = 0;
  for (let i = 0; i < data.length; i++) {
    if (Math.random() < 0.0028) crackle = 0.5 + Math.random() * 0.5;
    crackle *= 0.985;
    data[i] = (Math.random() * 2 - 1) * (0.32 + crackle);
  }
  return buffer;
}

/** Schedules one page turn: a swish that rises and falls, then the page settling. */
export function schedulePage(ac: BaseAudioContext, heavy: boolean, at = ac.currentTime) {
  const length = heavy ? 0.62 : 0.5;
  const pitch = 0.9 + Math.random() * 0.25;

  const swish = ac.createBufferSource();
  swish.buffer = paper(ac, length);
  const band = ac.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 0.7;
  const base = (heavy ? 900 : 2100) * pitch;
  band.frequency.setValueAtTime(base * 0.7, at);
  band.frequency.linearRampToValueAtTime(base * 1.7, at + length * 0.45);
  band.frequency.linearRampToValueAtTime(base * 0.8, at + length);
  const level = ac.createGain();
  level.gain.setValueAtTime(0.0001, at);
  level.gain.exponentialRampToValueAtTime(heavy ? 0.22 : 0.3, at + length * 0.35);
  level.gain.exponentialRampToValueAtTime(0.0001, at + length);
  swish.connect(band).connect(level).connect(ac.destination);
  swish.start(at);

  const land = ac.createBufferSource();
  land.buffer = paper(ac, 0.16);
  const low = ac.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = heavy ? 260 : 700;
  const thud = ac.createGain();
  const hit = at + length * 0.86;
  thud.gain.setValueAtTime(0.0001, at);
  thud.gain.setValueAtTime(heavy ? 0.9 : 0.24, hit);
  thud.gain.exponentialRampToValueAtTime(0.0001, hit + 0.15);
  land.connect(low).connect(thud).connect(ac.destination);
  land.start(hit);
}

/** Plays a page turn. Only works after a click, drag or key press, which is when pages turn. */
export function playPage(heavy: boolean) {
  try {
    ctx ??= new AudioContext();
    const ac = ctx;
    if (ac.state === "suspended") void ac.resume().then(() => schedulePage(ac, heavy));
    else schedulePage(ac, heavy);
  } catch {
    // No audio on this device: the book still works silently
  }
}
