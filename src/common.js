const $ = (id) => document.getElementById(id);
const set = (id, t) => ($(id).textContent = t);
const num = (n) => Math.round(n).toLocaleString('en-GB');
const temp = (n) => n.toFixed(1).replace('-', '−') + '°C';
const bounded = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const blend = (a, b, k) => a + (b - a) * k;
const tau = 2 * Math.PI;
const pics = Object.fromEntries(
  Object.entries(images).map(([id, src]) => [id, Object.assign(new Image(), { src })]),
);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function bar(el) {
  el.style.setProperty('--pct', (100 * (el.value - el.min)) / (el.max - el.min) + '%');
}
function bars() {
  document.querySelectorAll('input[type=range]').forEach(bar);
}
function selectBtn(parent, i) {
  [...$(parent).querySelectorAll('button')].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
}
function buttons(id, names, fn) {
  $(id).replaceChildren(
    ...names.map((n, i) => {
      let b = document.createElement('button');
      b.textContent = n;
      b.onclick = () => fn(i);
      return b;
    }),
  );
}
function surface(id) {
  let el = $(id),
    w = el.clientWidth,
    h = el.clientHeight,
    d = Math.min(2, devicePixelRatio || 1);
  if (!w || !h) return;
  if (el.width !== w * d || el.height !== h * d) {
    el.width = w * d;
    el.height = h * d;
  }
  const c = el.getContext('2d');
  c.setTransform(d, 0, 0, d, 0, 0);
  c.clearRect(0, 0, w, h);
  return { c, w, h };
}
function path(c, points, col, width = 1, dash = []) {
  c.beginPath();
  for (let [x, y] of points) c.lineTo(x, y);
  c.strokeStyle = col;
  c.lineWidth = width;
  c.setLineDash(dash);
  c.stroke();
  c.setLineDash([]);
}
function dot(c, x, y, r, col) {
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fillStyle = col;
  c.fill();
}
function text(c, t, x, y, col = 'white', size = 12, align = 'center', weight = 620) {
  c.fillStyle = col;
  c.font = weight + ' ' + size + 'px Inter, sans-serif';
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(t, x, y);
}
function pill(c, t, x, y, bg = '#0b3149de', col = 'white', size = 12) {
  c.font = '620 ' + size + 'px Inter, sans-serif';
  let w = c.measureText(t).width + 17;
  c.fillStyle = bg;
  c.beginPath();
  c.roundRect(x - w / 2, y - 12, w, 24, 7);
  c.fill();
  text(c, t, x, y, col, size);
}
function mist(c, w, h, y, r, col) {
  c.fillStyle = grad(c, 0, y - r, y + r, ['#e0ecf400', col, '#dcecf900']);
  c.fillRect(0, y - r, w, 2 * r);
}
function cloud(c, id, x, y, u, a = 1) {
  let b = pics[id];
  if (!b?.naturalWidth || a <= 0) return;
  c.save();
  c.globalAlpha = bounded(a);
  c.translate(x, y);
  c.scale(u / 1.55, u / 1.55);
  c.drawImage(b, -605, 22 - b.height);
  c.restore();
}
function sun(c, x, y, r = 14, a = 1) {
  c.save();
  c.globalAlpha = bounded(a);
  let halo = c.createRadialGradient(x, y, r, x, y, r * 8);
  ['#fff1bfaf', '#ffe7b54a', '#fff4c000'].forEach((s, i) => halo.addColorStop(i / 2, s));
  c.fillStyle = halo;
  c.fillRect(x - r * 8, y - r * 8, 16 * r, 16 * r);
  dot(c, x, y, r, '#fffde6');
  c.restore();
}
function ground(c, w, h, base, shade = 0) {
  let size = (h - base) / 0.176;
  c.drawImage(land, 0, h - size, w, size);
  if (shade) {
    c.fillStyle = 'rgba(8,30,54,' + shade + ')';
    c.fillRect(0, 0, w, h);
  }
}
function start(update, draw) {
  buildLand(0);
  bars();
  $('notes').onclick = () => $('guide').showModal();
  $('close').onclick = () => $('guide').close();
  let last = 0,
    clock = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (t - last < 40) return;
    const dt = Math.min(0.12, (t - last) / 1000);
    last = t;
    if (document.hidden || !document.body.clientWidth || $('guide').open) return;
    if (!motion.matches) clock += dt;
    if (update(dt) || !motion.matches) draw(clock);
  }
  new ResizeObserver(() => draw(clock)).observe(document.querySelector('main'));
  Promise.allSettled([document.fonts.ready, ...Object.values(pics).map((im) => im.decode())]).then(() => {
    draw(0);
    requestAnimationFrame(frame);
  });
}
