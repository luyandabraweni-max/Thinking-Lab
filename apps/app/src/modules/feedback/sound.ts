// Two short, quiet sounds made on the device, so there is nothing to download. Neither is a buzzer: "again" is one soft
// low note that means "look once more", never "wrong".
export type Tone = "yes" | "again";
const NOTES: Record<Tone, [hz: number, at: number][]> = { yes: [[523, 0], [784, 0.12]], again: [[330, 0]] };
let ctx: AudioContext | undefined;

export function play(tone: Tone) {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    for (const [hz, at] of NOTES[tone]) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
      o.type = "sine"; o.frequency.value = hz;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.4);
    }
  } catch { /* no sound on this device: the words and the symbol say the same thing */ }
}
