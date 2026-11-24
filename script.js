const boton = document.querySelector('#boton');
const texto = document.querySelector('#texto');

boton.addEventListener('click', () => {
  texto.hidden = !texto.hidden;
  boton.setAttribute('aria-expanded', String(!texto.hidden));
});

const play = document.querySelector('#play');
const opcionsJoc = document.querySelector('#opcions-joc');

play.addEventListener('click', () => {
  const expanded = play.getAttribute('aria-expanded') === 'true';
  play.setAttribute('aria-expanded', String(!expanded));
  opcionsJoc.hidden = expanded;
  play.hidden = !expanded;
  portada.classList.toggle('opcions-obertes', !expanded);
  if (!expanded) {
    opcionsJoc.querySelector('button').focus();
  }
});

const portada = document.querySelector('.portada');
portada.addEventListener('click', event => {
  if (!portada.classList.contains('opcions-obertes') || event.target.closest('h1, button, a')) return;
  opcionsJoc.hidden = true;
  play.hidden = false;
  play.setAttribute('aria-expanded', 'false');
  portada.classList.remove('opcions-obertes');
  play.focus({ preventScroll: true });
});

const canvas = document.createElement('canvas');
canvas.className = 'pixels-fons';
canvas.setAttribute('aria-hidden', 'true');
portada.prepend(canvas);
const context = canvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pointer = { x: -1000, y: -1000 };
const colors = ['#a78b65', '#d1b48b', '#776a57', '#f0d9a8'];
const pixels = Array.from({ length: 45 }, (_, index) => ({
  x: Math.random(),
  y: Math.random(),
  size: 4 + (index % 3) * 4,
  phase: Math.random() * Math.PI * 2,
  color: colors[index % colors.length]
}));
let width = 0;
let height = 0;
let frame;
let visible = false;

function resizePixels() {
  width = portada.clientWidth;
  height = portada.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  if (reducedMotion.matches) drawPixels(0);
}

function drawPixels(time) {
  context.clearRect(0, 0, width, height);
  for (const pixel of pixels) {
    const drift = reducedMotion.matches ? 0 : time * 0.00025 + pixel.phase;
    let x = pixel.x * width + Math.sin(drift) * 18;
    let y = pixel.y * height + Math.cos(drift * 0.7) * 24;
    const distance = Math.hypot(x - pointer.x, y - pointer.y);
    if (!reducedMotion.matches && distance > 0 && distance < 140) {
      const push = (1 - distance / 140) * 36;
      x += (x - pointer.x) / distance * push;
      y += (y - pointer.y) / distance * push;
    }
    context.globalAlpha = 0.35;
    context.fillStyle = pixel.color;
    context.fillRect(Math.round(x / 4) * 4, Math.round(y / 4) * 4, pixel.size, pixel.size);
  }
  if (visible && !document.hidden && !reducedMotion.matches) {
    frame = requestAnimationFrame(drawPixels);
  }
}

function updatePixelAnimation() {
  cancelAnimationFrame(frame);
  drawPixels(performance.now());
}

portada.addEventListener('pointermove', event => {
  const bounds = portada.getBoundingClientRect();
  pointer.x = event.clientX - bounds.left;
  pointer.y = event.clientY - bounds.top;
});
portada.addEventListener('pointerleave', () => {
  pointer.x = -1000;
  pointer.y = -1000;
});
new ResizeObserver(resizePixels).observe(portada);
new IntersectionObserver(entries => {
  visible = entries[0].isIntersecting;
  updatePixelAnimation();
}).observe(portada);
reducedMotion.addEventListener('change', updatePixelAnimation);
document.addEventListener('visibilitychange', updatePixelAnimation);

document.querySelector('.jugar').addEventListener('click', () => {
  window.location.href = 'en-proces.html';
});

document.querySelector('.jugar-lesionat').addEventListener('click', () => {
  window.location.href = 'en-proces.html';
});
