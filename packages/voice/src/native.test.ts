import { beforeEach, expect, it, vi } from "vitest";

const tts = vi.hoisted(() => ({ speak: vi.fn(), stop: vi.fn(async () => {}), getSupportedVoices: vi.fn() }));
vi.mock("@capacitor/core", async real => ({ ...(await real<object>()), Capacitor: { isNativePlatform: () => true } }));
vi.mock("@capacitor-community/text-to-speech", () => ({ TextToSpeech: tts }));
vi.mock("@capacitor-community/speech-recognition", () => ({ SpeechRecognition: {} }));
import { chunks, speak, stopSpeaking, voiceStatus } from "./engines";

beforeEach(() => { vi.useFakeTimers(); tts.speak.mockReset().mockResolvedValue(undefined); tts.stop.mockClear(); });

it("reads with the phone's own voice in the apps, at the learner's speed", async () => {
  await speak("Hello there.", "en-ZA", 0.8);
  expect(tts.speak).toHaveBeenCalledExactlyOnceWith({ text: "Hello there.", lang: "en-ZA", rate: 0.8, category: "playback" });
});
it("waits for a voice that is still starting, then uses another English voice if there is no South African one", async () => {
  tts.speak.mockImplementation(async o => { if (o.lang !== "en-GB") throw new Error("not supported"); });
  const done = speak("Hello.");
  await vi.advanceTimersByTimeAsync(3000); await done;
  expect(tts.speak.mock.calls.map(c => c[0].lang)).toEqual(["en-ZA", "en-ZA", "en-ZA", "en-GB"]);
});
it("stops at once, though Android never answers for a stopped line", async () => {
  tts.speak.mockReturnValue(new Promise(() => {}));
  const done = speak("A long story.");
  await vi.advanceTimersByTimeAsync(0);
  stopSpeaking();
  await done; // would hang here
  expect(tts.stop).toHaveBeenCalled();
});
it("doesn't start a line that was stopped while the voice was still starting", async () => {
  tts.speak.mockRejectedValue(new Error("not yet"));
  void speak("Hello.");
  await vi.advanceTimersByTimeAsync(100);
  stopSpeaking();
  await vi.advanceTimersByTimeAsync(5000);
  expect(tts.speak).toHaveBeenCalledTimes(1);
});
it("splits long texts between sentences and loses nothing", () => {
  const text = Array.from({ length: 300 }, (_, i) => `This is sentence number ${i}.`).join(" "), parts = chunks(text);
  expect(parts.length).toBeGreaterThan(1);
  expect(parts.every(p => p.length <= 3000 && p.endsWith("."))).toBe(true);
  expect(parts.join(" ")).toBe(text);
  expect(chunks("x".repeat(7000)).map(p => p.length)).toEqual([3000, 3000, 1000]);
});
it("says whether the tablet can read aloud offline", async () => {
  tts.getSupportedVoices.mockResolvedValueOnce({ voices: [{ lang: "en-ZA", localService: true }] });
  expect(await voiceStatus()).toEqual({ ready: "yes", southAfrican: true });
  tts.getSupportedVoices.mockResolvedValueOnce({ voices: [{ lang: "en-GB", localService: false }, { lang: "fr-FR", localService: true }] });
  expect(await voiceStatus()).toEqual({ ready: "online", southAfrican: false });
  tts.getSupportedVoices.mockResolvedValue({ voices: [] });
  const none = voiceStatus(); await vi.advanceTimersByTimeAsync(3000);
  expect(await none).toEqual({ ready: "no", southAfrican: false });
});
