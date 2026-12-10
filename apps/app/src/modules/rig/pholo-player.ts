import initRive, { type LinearAnimationInstance } from "@rive-app/canvas-advanced";
import wasm from "@rive-app/canvas-advanced/rive.wasm?url";

// In source order in docs/design/pholo/triangle-rig/scene.rml. Local exports can omit timeline names.
export const timelines = {
  greeting: [0, 150], idle: [1, 240], look: [2, 82], talk: [3, 120],
  celebrate: [4, 105], point: [5, 108], gentleWave: [6, 118], blink: [7, 18],
  wavePose: [8, 1], pointPose: [9, 1], thumbsPose: [10, 1], thinkingPose: [11, 1],
} as const;
export type Timeline = keyof typeof timelines;

export const pivots = [
  { name: "Triangle", x: 280, y: 313 },
  { name: "Left shoulder", x: 168, y: 281 },
  { name: "Left elbow", x: 156, y: 305 },
  { name: "Left wrist", x: 144, y: 327 },
  { name: "Right shoulder", x: 402, y: 276 },
  { name: "Right elbow", x: 413, y: 301 },
  { name: "Right wrist", x: 424, y: 323 },
];

export async function loadPholo(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const [rive, bytes] = await Promise.all([
    initRive({ locateFile: () => wasm }),
    fetch(new URL("../../rig/pholo-rig.riv", document.baseURI), { signal }).then(response => {
      if (!response.ok) throw new Error("Could not load Pholo’s artwork.");
      return response.arrayBuffer();
    }),
  ]);
  signal.throwIfAborted();
  const file = await rive.load(new Uint8Array(bytes), undefined, false);
  if (signal.aborted) {
    file.unref();
    signal.throwIfAborted();
  }

  const renderer = rive.makeRenderer(canvas);
  let artboard = file.artboardByName("Pholo");
  let clip: LinearAnimationInstance | undefined;
  let remaining = 0;
  let frame = 0;
  let previousTime: number | undefined;
  let speed = 1;
  let visible = true;

  function draw() {
    renderer.beginFrame();
    renderer.save();
    renderer.align(rive.Fit.contain, rive.Alignment.center, {
      minX: 0, minY: 0, maxX: canvas.width, maxY: canvas.height,
    }, artboard.bounds);
    artboard.draw(renderer);
    renderer.restore();
    rive.resolveAnimationFrame();
  }

  function resize() {
    const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
    if (!size || (size === canvas.width && size === canvas.height)) return;
    canvas.width = canvas.height = size;
    draw();
  }

  function stopFrame() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = undefined;
  }

  function tick(timestamp: number) {
    frame = 0;
    if (!clip || !visible || document.hidden) return;
    const delta = previousTime === undefined ? 0 : Math.min(0.05, (timestamp - previousTime) / 1000) * speed;
    previousTime = timestamp;
    const step = Math.min(delta, remaining);
    clip.advance(step);
    remaining -= step;
    clip.apply(1);
    artboard.advance(step);
    draw();
    if (remaining > 0) frame = requestAnimationFrame(tick);
    else {
      clip.delete();
      clip = undefined;
      previousTime = undefined;
    }
  }

  function resumeIfVisible() {
    stopFrame();
    if (clip && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function show(timeline?: Timeline, play = false) {
    stopFrame();
    clip?.delete();
    clip = undefined;
    artboard.delete();
    artboard = file.artboardByName("Pholo");
    if (timeline) {
      const [index, frames] = timelines[timeline];
      remaining = frames / 60;
      const animation = artboard.animationByIndex(index);
      clip = new rive.LinearAnimationInstance(animation, artboard);
      clip.advance(0);
      clip.apply(1);
    }
    artboard.advance(0);
    draw();
    if (play) resumeIfVisible();
    else {
      clip?.delete();
      clip = undefined;
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    resumeIfVisible();
  });
  const resizeObserver = new ResizeObserver(resize);
  observer.observe(canvas);
  resizeObserver.observe(canvas);
  document.addEventListener("visibilitychange", resumeIfVisible);
  resize();
  show();

  return {
    show,
    setSpeed(value: number) { speed = value; },
    dispose() {
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", resumeIfVisible);
      stopFrame();
      clip?.delete();
      artboard.delete();
      renderer.delete();
      file.unref();
    },
  };
}
