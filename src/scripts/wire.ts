/**
 * The hero's wire sculpture, drawn live. It is the ring geometry from src/lib/sculpture.ts, but on
 * a canvas, so the rings can flow around the tube, the shape can breathe between the ribbon and the
 * plain torus, and the whole thing can lean toward the pointer.
 *
 * It draws itself in over the first two seconds, ring after ring, and turns further as the page scrolls.
 */
const RINGS = 48;
const STEPS = 96;
const CHUNK = 12;
const TAU = Math.PI * 2;
const VIEW = 520;

export function startWire(canvas: HTMLCanvasElement, color: string): () => void {
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  const cosU = new Float32Array(STEPS + 1), sinU = new Float32Array(STEPS + 1);
  for (let step = 0; step <= STEPS; step++) {
    cosU[step] = Math.cos(step / STEPS * TAU);
    sinU[step] = Math.sin(step / STEPS * TAU);
  }
  const px = new Float32Array(STEPS + 1), py = new Float32Array(STEPS + 1), pz = new Float32Array(STEPS + 1);

  let size = 0, ratio = 1;
  function resize() {
    const box = canvas.getBoundingClientRect();
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    size = box.width;
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(box.height * ratio);
  }

  let targetX = 0, targetY = 0, leanX = 0, leanY = 0;
  const onPointer = (event: PointerEvent) => {
    targetX = event.clientX / window.innerWidth - .5;
    targetY = event.clientY / window.innerHeight - .5;
  };

  let time = 0, last = 0, frame = 0, running = false;

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const delta = last ? Math.min(now - last, 50) / 1000 : 0;
    last = now;
    time += delta;
    leanX += (targetX - leanX) * .06;
    leanY += (targetY - leanY) * .06;

    // Ribbon (0) to torus (1) and back, about every 26 seconds.
    const morph = .5 - .5 * Math.cos(time * .24);
    const flow = time * .1;
    const phase = time * .32;
    const scrolled = Math.min(window.scrollY / 900, 1.6);
    const pitch = .92 + Math.sin(time * .17) * .1 + leanY * .5 - scrolled * .35;
    const yaw = -.26 + Math.sin(time * .11) * .22 + leanX * .9 + scrolled * 1.1;
    // The entrance: each ring is drawn from its start to its end, the rings following one another.
    const intro = Math.min(1, time / 2.2);
    const drawn = 1 - Math.pow(1 - intro, 3);
    const roll = -.38 + time * .05;
    const cx = Math.cos(pitch), sx = Math.sin(pitch);
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cz = Math.cos(roll), sz = Math.sin(roll);
    const scale = size / VIEW;

    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    context!.clearRect(0, 0, size, size);
    context!.strokeStyle = color;
    context!.lineWidth = Math.max(.7, scale * .8);
    context!.lineJoin = 'round';

    for (let ring = 0; ring < RINGS; ring++) {
      const v = ring / RINGS * TAU + flow;
      const radius = 148 + 53 * Math.cos(v);
      const depth = 53 * Math.sin(v);
      for (let step = 0; step <= STEPS; step++) {
        const x = radius * cosU[step], y = radius * sinU[step];
        const z = depth + (1 - morph) * 69 * Math.sin(step / STEPS * TAU * 2 + phase);
        const y1 = y * cx - z * sx, z1 = y * sx + z * cx;
        const x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy;
        const perspective = 700 / (700 - z2);
        px[step] = (260 + (x2 * cz - y1 * sz) * perspective) * scale;
        py[step] = (258 + (x2 * sz + y1 * cz) * perspective) * scale;
        pz[step] = z2;
      }
      // Lines nearer the viewer are brighter; that is all the shading there is.
      const reach = intro >= 1 ? STEPS : Math.round(Math.min(1, Math.max(0, drawn * 1.7 - ring / RINGS * .7)) * STEPS);
      for (let start = 0; start < reach; start += CHUNK) {
        const near = (pz[start + CHUNK / 2] + 230) / 460;
        context!.globalAlpha = .1 + .62 * Math.min(1, Math.max(0, near));
        context!.beginPath();
        context!.moveTo(px[start], py[start]);
        for (let step = start + 1; step <= Math.min(start + CHUNK, reach); step++) context!.lineTo(px[step], py[step]);
        context!.stroke();
      }
    }
  }

  function play() {
    if (running) return;
    running = true;
    last = 0;
    frame = requestAnimationFrame(draw);
  }
  function pause() {
    running = false;
    cancelAnimationFrame(frame);
  }

  resize();
  const resized = new ResizeObserver(resize);
  resized.observe(canvas);
  // Only draw while the sculpture is on screen.
  const seen = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting ? play() : pause()));
  seen.observe(canvas);
  window.addEventListener('pointermove', onPointer, { passive: true });

  return () => {
    pause();
    resized.disconnect();
    seen.disconnect();
    window.removeEventListener('pointermove', onPointer);
  };
}
