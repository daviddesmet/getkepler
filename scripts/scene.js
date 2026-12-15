/* global IntersectionObserver, ResizeObserver, cancelAnimationFrame, devicePixelRatio, document, matchMedia, requestAnimationFrame */
// Perspective projection for a sparse scene. Drawing into a 2D canvas avoids
// loading the WebGL renderer and works on devices without GPU acceleration.
import { PerspectiveCamera } from "three/src/cameras/PerspectiveCamera.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { Matrix4 } from "three/src/math/Matrix4.js";

const space = document.querySelector(".horizon");
const hero = document.querySelector(".hero");
const canvas = document.createElement("canvas");
canvas.setAttribute("aria-hidden", "true");
space.prepend(canvas);
const ctx = canvas.getContext("2d");
const camera = new PerspectiveCamera(46, 1, 0.1, 80);
camera.position.z = 10;
const world = new Matrix4();
const projected = new Vector3();
const stars = Array.from({ length: 370 }, () => ({
  point: new Vector3((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 10, Math.random() * 5 - 2.5),
  phase: Math.random() * 6.28,
  radius: Math.random() ** 3 * 1.25 + 0.4,
}));
let width,
  height,
  x = 0,
  y = 0,
  aimX = 0,
  aimY = 0;
new ResizeObserver(() => {
  width = space.offsetWidth;
  height = space.offsetHeight;
  const scale = Math.min(devicePixelRatio, 1.5, 2300 / width);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}).observe(space);
hero.addEventListener("pointermove", (e) => {
  const bounds = hero.getBoundingClientRect();
  aimX = (e.clientX - bounds.left) / bounds.width - 0.5;
  aimY = (e.clientY - bounds.top) / bounds.height - 0.5;
});
hero.addEventListener("pointerleave", () => {
  aimX = aimY = 0;
});

function dot(u, v, r, glow) {
  ctx.beginPath();
  ctx.arc(u, v, r, 0, Math.PI * 2);
  if (glow) {
    ctx.shadowColor = "#719bff";
    ctx.shadowBlur = 10;
  }
  ctx.fill();
  ctx.shadowBlur = 0;
}
function draw(t) {
  x += (aimX - x) * 0.09;
  y += (aimY - y) * 0.09;
  ctx.clearRect(0, 0, width, height);
  world.makeRotationY(0.09 * x + 0.06 * Math.sin(t * 0.16));
  camera.position.set(x * 0.5, -y * 0.46, 10);
  camera.updateMatrixWorld();
  ctx.fillStyle = "#e8f3ff";
  for (const star of stars) {
    const p = projected.copy(star.point).applyMatrix4(world).project(camera);
    if (p.y < 0.06) continue;
    ctx.globalAlpha = 0.56 + 0.38 * Math.sin(t * 0.74 + star.phase);
    dot(((1 + p.x) * width) / 2, ((1 - p.y) * height) / 2, star.radius, star.radius > 1.48);
  }
  ctx.globalAlpha = 1;
  // Satellite tracks stay clear of the copy and continue behind the IDE.
  ctx.strokeStyle = "rgba(144,180,255,.24)";
  ctx.lineWidth = 0.85;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(width * 0.5, height * 0.67);
    ctx.scale(side, 1);
    ctx.rotate(0.32 + y * 0.025);
    const a = width * 0.63,
      b = height * 0.415;
    ctx.beginPath();
    ctx.ellipse(0, 0, a, b, 0, -1.34, 0.08);
    ctx.stroke();
    const angle = -0.96 + 0.22 * Math.sin(t * 0.24 + side * 0.6) + x * 0.08;
    dot(a * Math.cos(angle), b * Math.sin(angle), 2.9, true);
    ctx.restore();
  }
}
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
let visible = false,
  frame,
  last = 0;
function tick(now) {
  if (width && now - last >= 33) {
    draw(now / 1000);
    last = now;
  }
  frame = requestAnimationFrame(tick);
}
function sync() {
  cancelAnimationFrame(frame);
  if (visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(tick);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe(hero);
document.addEventListener("visibilitychange", sync);
reduce.addEventListener("change", sync);
