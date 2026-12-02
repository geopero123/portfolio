/**
 * The wire sculpture, drawn live on a canvas that sits behind the whole home page.
 *
 * In the hero it is the ring geometry from src/lib/sculpture.ts: it draws itself in, breathes
 * between the ribbon and the plain torus, and leans toward the pointer. As the page scrolls, the
 * rings are cut open and pulled straight, one after another, into a long twisted ribbon that runs
 * behind the rest of the page. Scrolling twists it, and the lines bow around the pointer.
 */
const RINGS = 48;
const STEPS = 96;
const CHUNK = 12;
const TAU = Math.PI * 2;
const VIEW = 520;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

/** `anchor` is the box in the hero where the sculpture sits while it is still a sculpture. */
export function startWire(canvas: HTMLCanvasElement, anchor: HTMLElement, color: string): () => void {
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  const cosU = new Float32Array(STEPS + 1), sinU = new Float32Array(STEPS + 1);
  for (let step = 0; step <= STEPS; step++) {
    cosU[step] = Math.cos(step / STEPS * TAU);
    sinU[step] = Math.sin(step / STEPS * TAU);
  }
  const px = new Float32Array(STEPS + 1), py = new Float32Array(STEPS + 1), pa = new Float32Array(STEPS + 1);
  // The unwound ribbon, per step along its length: where it is, and how far it has twisted there.
  const lineX = new Float32Array(STEPS + 1), lineY = new Float32Array(STEPS + 1);
  const twistCos = new Float32Array(STEPS + 1), twistSin = new Float32Array(STEPS + 1);

  let width = 0, height = 0, ratio = 1;
  function resize() {
    const box = canvas.getBoundingClientRect();
    width = box.width;
    height = box.height;
    // A full-screen canvas on a large, dense display is a lot of pixels; cap them.
    ratio = Math.max(1, Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(4_500_000 / Math.max(1, width * height))));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }

  let targetX = 0, targetY = 0, leanX = 0, leanY = 0;
  let mouseX = -9999, mouseY = -9999, pull = 0, pullTarget = 0;
  const onPointer = (event: PointerEvent) => {
    targetX = event.clientX / window.innerWidth - .5;
    targetY = event.clientY / window.innerHeight - .5;
    if (event.pointerType !== 'mouse') return;
    mouseX = event.clientX;
    mouseY = event.clientY;
    pullTarget = 1;
  };
  const onLeave = () => { pullTarget = 0; };

  let time = 0, last = 0, frame = 0;

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const delta = last ? Math.min(now - last, 50) / 1000 : 0;
    last = now;
    time += delta;
    leanX += (targetX - leanX) * .06;
    leanY += (targetY - leanY) * .06;
    pull += (pullTarget - pull) * .08;

    const scrollY = window.scrollY;
    const box = anchor.getBoundingClientRect();
    const scale = box.width / VIEW;
    // Unwinding starts once the sculpture has risen above the middle of the screen.
    const start = Math.max(40, box.top + scrollY + box.height / 2 - height * .38);
    const unwound = clamp((scrollY - start) / (height * .7));

    // Ribbon (0) to torus (1) and back, about every 26 seconds.
    const morph = .5 - .5 * Math.cos(time * .24);
    const flow = time * .1;
    const phase = time * .32;
    const turned = Math.min(scrollY / 900, 1.6);
    const pitch = .92 + Math.sin(time * .17) * .1 + leanY * .5 - turned * .35;
    const yaw = -.26 + Math.sin(time * .11) * .22 + leanX * .9 + turned * 1.1;
    const roll = -.38 + time * .05;
    const cx = Math.cos(pitch), sx = Math.sin(pitch);
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cz = Math.cos(roll), sz = Math.sin(roll);
    // The entrance: each ring is drawn from its start to its end, the rings following one another.
    const intro = Math.min(1, time / 2.2);
    const drawn = 1 - Math.pow(1 - intro, 3);

    // The unwound ribbon crosses the screen, wanders up and down as the page moves, and twists.
    const band = Math.min(height * .34, 300);
    const middle = height * (.52 + .2 * Math.sin(scrollY * .0011 + 1));
    const twist = TAU * .9 / Math.max(width, 600);
    if (unwound > 0) {
      for (let step = 0; step <= STEPS; step++) {
        const x = step / STEPS * (width + 240) - 120;
        const angle = x * twist + time * .22 + scrollY * .0032;
        lineX[step] = x;
        lineY[step] = middle + Math.sin(x * .0031 + time * .18) * height * .09 + Math.sin(x * .0013 - time * .11 + 2) * height * .06;
        twistCos[step] = Math.cos(angle);
        twistSin[step] = Math.sin(angle);
      }
    }

    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    context!.clearRect(0, 0, width, height);
    context!.strokeStyle = color;
    context!.lineJoin = 'round';

    for (let ring = 0; ring < RINGS; ring++) {
      // Rings let go one after another.
      const loose = unwound > 0 ? smooth(clamp(unwound * 1.5 - ring / RINGS * .5)) : 0;
      const lane = ring / (RINGS - 1) - .5;
      const v = ring / RINGS * TAU + flow;
      const radius = 148 + 53 * Math.cos(v);
      const depth = 53 * Math.sin(v);
      for (let step = 0; step <= STEPS; step++) {
        let x = 0, y = 0, alpha = 0;
        if (loose < 1) {
          const tx = radius * cosU[step], ty = radius * sinU[step];
          const tz = depth + (1 - morph) * 69 * Math.sin(step / STEPS * TAU * 2 + phase);
          const y1 = ty * cx - tz * sx, z1 = ty * sx + tz * cx;
          const x2 = tx * cy + z1 * sy, z2 = -tx * sy + z1 * cy;
          const perspective = 700 / (700 - z2);
          x = box.left + (260 + (x2 * cz - y1 * sz) * perspective) * scale;
          y = box.top + (258 + (x2 * sz + y1 * cz) * perspective) * scale;
          // Lines nearer the viewer are brighter; that is all the shading there is.
          alpha = .1 + .62 * clamp((z2 + 230) / 460);
        }
        if (loose > 0) {
          let fx = lineX[step], fy = lineY[step] + lane * band * twistCos[step];
          // The lines bow around the pointer.
          if (pull > .01) {
            const dx = fx - mouseX, dy = fy - mouseY;
            const distance = dx * dx + dy * dy;
            if (distance < 160_000) {
              const push = Math.exp(-distance / 26_000) * 44 * pull / Math.sqrt(distance + 900);
              fx += dx * push * .4;
              fy += dy * push;
            }
          }
          const faint = .05 + .15 * clamp(lane * twistSin[step] + .5);
          x += (fx - x) * loose;
          y += (fy - y) * loose;
          alpha += (faint - alpha) * loose;
        }
        px[step] = x;
        py[step] = y;
        pa[step] = alpha;
      }
      context!.lineWidth = Math.max(.7, scale * .8) * (1 - loose) + loose;
      const reach = intro >= 1 ? STEPS : Math.round(clamp(drawn * 1.7 - ring / RINGS * .7) * STEPS);
      for (let from = 0; from < reach; from += CHUNK) {
        context!.globalAlpha = pa[from + CHUNK / 2];
        context!.beginPath();
        context!.moveTo(px[from], py[from]);
        for (let step = from + 1; step <= Math.min(from + CHUNK, reach); step++) context!.lineTo(px[step], py[step]);
        context!.stroke();
      }
    }
  }

  resize();
  const resized = new ResizeObserver(resize);
  resized.observe(canvas);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    resized.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.documentElement.removeEventListener('pointerleave', onLeave);
  };
}
