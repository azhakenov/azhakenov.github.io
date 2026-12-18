const J_CRITICAL = 4 / 3;
const J_MIN = 0.2;
const J_MAX = 3;
const J_START = 0.95;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => {
  const u = clamp(t, 0, 1);
  return u * u * (3 - 2 * u);
};
const sigmoid = (u) => 1 / (1 + Math.exp(-u));
function envelope(j) {
  const bound = smooth((j - J_CRITICAL + 0.08) / 0.16);
  const cloudLength = 3 + 5 / j;
  const boundLength = 0.9 + 0.9 / (0.3 + Math.max(0, j - J_CRITICAL));
  return {
    bound,
    length: lerp(cloudLength, boundLength, bound),
    height: lerp(22, 64, bound)
  };
}
function readPalette() {
  const css = getComputedStyle(document.documentElement);
  const hsl = (name) => css.getPropertyValue(name).trim();
  return {
    ink: hsl("--foreground"),
    muted: hsl("--muted-foreground"),
    up: hsl("--spin-up"),
    down: hsl("--spin-down"),
    impurity: hsl("--impurity"),
    spinon: hsl("--spinon")
  };
}
const color = (hsl, alpha = 1) => `hsl(${hsl} / ${alpha})`;
function phaseText(j) {
  return j < J_CRITICAL ? "Kondo phase: the impurity is screened by a cloud of bulk spinons." : "Bound-mode phase: the impurity is screened by a mode localized at the edge.";
}
const canvas = document.querySelector("canvas"), ctx = canvas.getContext("2d");
const slider = document.querySelector("#coupling");
const jRef = { current: J_START }, alignTo = { current: document.querySelector("#controls") };
function init() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let palette = readPalette();
  let width = 0;
  let height = 0;
  let x0 = 0;
  let spacing = 56;
  let sites = 0;
  const walls = reducedMotion ? [
    { x: 5.5, v: 0, q: -1 },
    { x: 9.5, v: 0, q: 1 }
  ] : [];
  let offset = 0;
  let shown = envelope(jRef.current);
  let nextPair = 1.2;
  let last = performance.now();
  let time = 0;
  let frame = 0;
  let visible = true;
  const measure = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const box = canvas.getBoundingClientRect();
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const anchor = alignTo.current?.getBoundingClientRect().left ?? 24;
    x0 = anchor - box.left + 14;
    spacing = clamp(width / 18, 44, 76);
    sites = Math.ceil((width - x0) / spacing) + 3;
  };
  const spawn = (site) => {
    if (walls.length >= 6) return;
    const speed = 3.2;
    walls.push({ x: site - 0.5, v: -speed, q: -1 }, { x: site + 0.5, v: speed, q: 1 });
  };
  const step = (dt) => {
    time += dt;
    for (const wall of walls) {
      wall.x += wall.v * dt;
      if (wall.x < 0.5 && wall.v < 0) {
        wall.x = 0.5;
        wall.v = -wall.v;
      }
    }
    for (let i = walls.length - 1; i >= 0; i--) {
      if (walls[i].x > sites + 3) {
        offset += Math.PI * walls[i].q;
        walls.splice(i, 1);
      }
    }
    nextPair -= dt;
    if (nextPair <= 0) {
      const visibleSites = Math.floor((width - x0) / spacing);
      spawn(3 + Math.floor(Math.random() * Math.max(2, visibleSites * 0.45)));
      nextPair = 4.5 + Math.random() * 3;
    }
    const target = envelope(jRef.current);
    const k = 1 - Math.exp(-dt * 7);
    shown = {
      bound: lerp(shown.bound, target.bound, k),
      length: lerp(shown.length, target.length, k),
      height: lerp(shown.height, target.height, k)
    };
  };
  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const coupling = jRef.current;
    const baseY = height * 0.45;
    const y = baseY + (reducedMotion ? 0 : 3 * Math.sin(time * 0.9));
    const arrow = clamp(spacing * 0.92, 40, 66);
    const shadowY = baseY + arrow * 0.5 + 44;
    const fadeFrom = x0 + (width - x0) * 0.5;
    const fade = (x) => Math.pow(clamp(1 - (x - fadeFrom) / (width - 24 - fadeFrom), 0, 1), 1.3);
    const amplitude = (n) => Math.exp(-n / shown.length);
    const modeColor = shown.bound > 0.5 ? palette.impurity : palette.up;
    for (let n = 0; n < sites; n++) {
      const x = x0 + n * spacing;
      const a = fade(x);
      if (a <= 0) break;
      const r = n === 0 ? 22 : 16;
      const shadow = ctx.createRadialGradient(x, shadowY, 0, x, shadowY, r);
      shadow.addColorStop(0, color(palette.ink, 0.3 * a));
      shadow.addColorStop(1, color(palette.ink, 0));
      ctx.save();
      ctx.translate(x, shadowY);
      ctx.scale(1, 0.26);
      ctx.translate(-x, -shadowY);
      ctx.fillStyle = shadow;
      ctx.fillRect(x - r, shadowY - r, 2 * r, 2 * r);
      ctx.restore();
    }
    const reach = Math.min(sites, shown.length * 4.5);
    const envAt = (u) => shown.height * Math.exp(-Math.max(u, 0) / shown.length) * smooth((u + 0.7) / 0.5);
    ctx.beginPath();
    for (let u = -0.7; u <= reach; u += 0.1) ctx.lineTo(x0 + u * spacing, y - envAt(u));
    for (let u = reach; u >= -0.7; u -= 0.1) ctx.lineTo(x0 + u * spacing, y + envAt(u));
    ctx.closePath();
    const fading = (alpha) => {
      const gradient = ctx.createLinearGradient(fadeFrom, 0, width - 24, 0);
      gradient.addColorStop(0, color(modeColor, alpha));
      gradient.addColorStop(1, color(modeColor, 0));
      return gradient;
    };
    ctx.fillStyle = fading(lerp(0.07, 0.11, shown.bound));
    ctx.fill();
    ctx.strokeStyle = fading(0.35);
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    const beat = reducedMotion ? 1 : Math.cos(time * 2.4);
    for (let u = -0.7; u <= reach; u += 0.05) {
      ctx.lineTo(x0 + u * spacing, y - envAt(u) * Math.cos(Math.PI * u) * beat);
    }
    ctx.strokeStyle = fading(0.8);
    ctx.lineWidth = 1.75;
    ctx.stroke();
    for (let n = 0; n < sites - 1; n++) {
      const xa = x0 + n * spacing;
      const a = fade(xa + spacing / 2);
      if (a <= 0) break;
      ctx.beginPath();
      ctx.moveTo(xa, y);
      ctx.lineTo(xa + spacing, y);
      if (n === 0) {
        ctx.strokeStyle = color(palette.impurity, 0.9);
        ctx.lineWidth = 2 + 2 * coupling;
      } else {
        ctx.strokeStyle = color(palette.up, 0.3 * a);
        ctx.lineWidth = 1.25;
      }
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.setLineDash([2, 7]);
    ctx.moveTo(fadeFrom, y);
    ctx.lineTo(width, y);
    ctx.strokeStyle = color(palette.up, 0.25);
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.setLineDash([]);
    for (let n = 0; n < sites; n++) {
      const x = x0 + n * spacing;
      const a = fade(x);
      if (a <= 0) break;
      let theta = offset;
      let nearWall = 0;
      for (const wall of walls) {
        theta += Math.PI * wall.q * sigmoid((wall.x - n) / 0.45);
        nearWall = Math.max(nearWall, Math.exp(-((wall.x - n) ** 2) / 0.9));
      }
      const stagger = n % 2 === 0 ? 1 : -1;
      let sx = stagger * Math.sin(theta) * 0.85;
      let sy = stagger * Math.sin(theta) * 0.5;
      let sz = stagger * Math.cos(theta);
      if (!reducedMotion) {
        const wobble = 0.1 + 0.5 * amplitude(n) * lerp(0.5, 1, shown.bound);
        const phase = time * 2.4 + n * Math.PI + (n > 6 ? n * 1.7 : 0);
        sx += wobble * Math.cos(phase);
        sy += wobble * Math.sin(phase);
      }
      const norm = Math.hypot(sx, sy, sz);
      sx /= norm;
      sy /= norm;
      sz /= norm;
      const dx = arrow * (sx + 0.3 * sy);
      const dy = arrow * (-sz + 0.22 * sy);
      const impurity = n === 0;
      const tone = impurity ? palette.impurity : sz > 0 ? palette.up : palette.down;
      const stroke = color(tone, a);
      const tailX = x - dx * 0.45;
      const tailY = y - dy * 0.45;
      const tipX = x + dx * 0.55;
      const tipY = y + dy * 0.55;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const head = impurity ? 14 : 11;
      if (nearWall > 0.05 && !impurity) {
        ctx.beginPath();
        ctx.arc(x, y, 21, 0, Math.PI * 2);
        ctx.fillStyle = color(palette.spinon, 0.22 * nearWall * a);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(tipX - ux * head * 0.8, tipY - uy * head * 0.8);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = impurity ? 4.25 : 2.75;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX - ux * head - uy * head * 0.45, tipY - uy * head + ux * head * 0.45);
      ctx.lineTo(tipX - ux * head + uy * head * 0.45, tipY - uy * head - ux * head * 0.45);
      ctx.closePath();
      ctx.fillStyle = stroke;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, impurity ? 10 : 6.5, 0, Math.PI * 2);
      ctx.fillStyle = stroke;
      ctx.fill();
    }
    ctx.textBaseline = "alphabetic";
    ctx.font = 'italic 16px "STIX Two Text Variable", "STIX Two Text", serif';
    ctx.textAlign = "center";
    ctx.fillStyle = color(palette.impurity);
    ctx.fillText("J", x0 + spacing / 2, y + 30);
    ctx.textAlign = "left";
    ctx.fillText("impurity", x0 - 12, y - Math.max(shown.height, arrow * 0.6) - 16);
    ctx.fillStyle = color(modeColor, 0.95);
    const label = shown.bound > 0.5 ? "bound mode" : "screening cloud";
    ctx.fillText(label, x0 + spacing * 1.1, shadowY + 34);
    ctx.textAlign = "center";
    for (const wall of walls) {
      const x = x0 + wall.x * spacing;
      const a = fade(x) * smooth((wall.x - 1.6) / 1.2);
      if (a <= 0.02) continue;
      ctx.fillStyle = color(palette.spinon, a);
      ctx.fillText("spinon", x, y - arrow * 0.62 - 16);
    }
  };
  const tick = (now) => {
    const dt = Math.min((now - last) / 1e3, 0.05);
    last = now;
    if (visible) {
      step(dt);
      draw();
    }
    frame = requestAnimationFrame(tick);
  };
  const redrawStill = () => {
    shown = envelope(jRef.current);
    draw();
  };
  measure();
  if (reducedMotion) redrawStill();
  else frame = requestAnimationFrame(tick);
  document.fonts?.ready.then(() => reducedMotion && redrawStill());
  const onResize = () => {
    measure();
    if (reducedMotion) redrawStill();
  };
  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(canvas);
  window.addEventListener("resize", onResize);
  const themeObserver = new MutationObserver(() => {
    palette = readPalette();
    if (reducedMotion) redrawStill();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = performance.now();
  });
  viewObserver.observe(canvas);
  const onVisibility = () => {
    last = performance.now();
  };
  document.addEventListener("visibilitychange", onVisibility);
  const onPointerDown = (event) => {
    const box = canvas.getBoundingClientRect();
    const site = Math.round((event.clientX - box.left - x0) / spacing);
    if (site >= 1 && site < sites - 2) flip(site);
  };
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("reset", () => {
    walls.length = 0;
    redrawStill();
  });
  document.querySelector("#flip").addEventListener("click", () => flip(Math.max(2, Math.round((width * 0.5 - x0) / spacing))));
  function flip(site) {
    if (reducedMotion) {
      walls.length = 0;
      spawn(site);
      redrawStill();
    } else spawn(site);
  }
  const onCoupling = () => reducedMotion && redrawStill();
  canvas.addEventListener("coupling", onCoupling);
  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    themeObserver.disconnect();
    viewObserver.disconnect();
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("coupling", onCoupling);
  };
}
init();
function update() {
  jRef.current = +slider.value;
  document.querySelector("output").textContent = "J = " + jRef.current.toFixed(2);
  document.querySelector("#phase").textContent = phaseText(jRef.current);
  canvas.dispatchEvent(new Event("coupling"));
}
slider.oninput = update;
document.querySelector("#reset").onclick = () => {
  slider.value = String(J_START);
  update();
  canvas.dispatchEvent(new Event("reset"));
};
update();
