let day = 0,
  stage = 0,
  playing = false,
  clock = 0,
  log = [],
  speed,
  angle,
  cloudsheet = document.createElement('canvas');
function texture() {
  cloudsheet.width = 1200;
  cloudsheet.height = 460;
  let c = cloudsheet.getContext('2d');
  seed = 744;
  for (let i = 0; i < 490; i++) {
    const x = random() * 1200,
      y = random() * 460,
      r = 40 + random() * 210;
    c.save();
    c.translate(x, y);
    c.scale(1, 0.22 + random() * 0.35);
    let g = c.createRadialGradient(0, 0, 0, 0, 0, r),
      col = random() > 0.48 ? '245,248,249' : '30,49,74';
    g.addColorStop(0, 'rgba(' + col + ',0.25)');
    g.addColorStop(1, 'rgba(' + col + ',0)');
    c.fillStyle = g;
    c.fillRect(-r, -r, 2 * r, 2 * r);
    c.restore();
  }
}
texture();
const answered = () => log[day] !== undefined;
function choose(i) {
  day = i;
  stage = 0;
  playing = false;
  selectBtn('days', i);
  resetRoute();
  refresh();
}
function resetRoute() {
  speed = skies[day].speed || 35;
  angle = 0;
  $('angle').value = angle;
  $('speed').value = speed;
  route();
}
function route() {
  const s = skies[day];
  $('route').hidden = !s.distance;
  set('mapTitle', s.name + ' · map at the start');
  set('detail', s.detail);
  set('speedText', speed + ' km/h');
  set('angleText', angle + '°');
  if (s.distance) {
    const window = eta(s.distance, speed, angle);
    set(
      'arrival',
      window
        ? 'Rain in roughly ' + window.map((v) => v.toFixed(1)).join('–') + ' hours'
        : 'Moving parallel to the band · no approach',
    );
  }
  bars();
  mapView();
}
function mapView() {
  if (!answered()) return;
  const q = surface('map');
  if (!q) return;
  const { c, w, h } = q,
    x = w * 0.72,
    y = h * 0.56;
  c.fillStyle = '#143c53';
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < w; i += 36)
    path(
      c,
      [
        [i, 0],
        [i, h],
      ],
      '#a5d9e715',
    );
  for (let i = 0; i < h; i += 36)
    path(
      c,
      [
        [0, i],
        [w, i],
      ],
      '#a5d9e715',
    );
  text(c, 'PLAN VIEW   /   NORTH ↑', w - 15, 19, '#cae7f3', 10, 'right');
  if (day < 2) {
    const warm = day === 0,
      col = warm ? '#ff9283' : '#70c6ff',
      front = w * 0.215,
      edge = w * 0.38;
    c.fillStyle = '#6cafdf70';
    c.fillRect(w * (warm ? 0.15 : 0.2), 0, w * (warm ? 0.23 : 0.1), h);
    path(
      c,
      [
        [front, 0],
        [front, h],
      ],
      col,
      3,
    );
    for (let t = 38; t < h - 34; t += 40) {
      if (warm) {
        c.beginPath();
        c.arc(front, t, 10, -Math.PI / 2, Math.PI / 2);
        c.fillStyle = col;
        c.fill();
      } else poly(c, [front, t - 10, front + 14, t, front, t + 10], col);
    }
    c.save();
    c.translate(edge, h * 0.42);
    c.rotate((-angle * Math.PI) / 180);
    const len = (w * 0.21 * speed) / 65;
    path(
      c,
      [
        [0, 0],
        [len, 0],
      ],
      'white',
      3,
    );
    poly(c, [len + 6, 0, len - 5, 6, len - 5, -6], 'white');
    c.restore();
    path(
      c,
      [
        [warm ? edge : w * 0.3, y],
        [x, y],
      ],
      '#cceafa',
      1.6,
      [4, 4],
    );
    text(c, skies[day].distance + ' km', w * 0.52, y + 19);
    text(c, 'Rain band', w * 0.25, h - 22, '#eaffff');
  } else {
    seed = 77;
    for (let i = 0; i < 22; i++) {
      let xx = random() * w * 0.88,
        yy = day === 2 ? h * (0.14 + random() * 0.13) : h * (0.19 + 0.72 * random());
      dot(c, xx, yy, 11 + random() * 20, '#58b6ef62');
    }
    text(c, day === 2 ? 'Rain passes to the north →' : 'Separate showers →', w * 0.5, h - 23);
  }
  dot(c, x, y, 7, 'white');
  dot(c, x, y, 4, '#ffbb66');
  pill(c, 'You', x, y - 24);
}
function predict(i) {
  if (answered()) return;
  log[day] = i;
  stage = 2;
  playing = true;
  refresh();
  route();
}
function refresh() {
  const s = skies[day],
    obs = atStage(s, stage),
    a = obs.clue,
    known = answered(),
    mins = Math.round(obs.time * 60);
  set('clock', String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0'));
  set('place', s.location + ' · Sky ' + (day + 1));
  set('air', temp(obs.temp));
  set('wind', a[4] + ' kt');
  set('pressure', Math.round(obs.pressure) + ' hPa');
  set('caption', a[1]);
  set('look', stage < 2.5 ? 'What to notice.' : 'What happened.');
  set('note', a[2]);
  $('progress').max = known ? 1000 : 400;
  $('progress').value = stage * 200;
  bars();
  $('progress').setAttribute('aria-valuetext', $('clock').textContent + ', ' + a[1]);
  set('play', playing ? 'Ⅱ Pause' : stage >= (known ? 5 : 2) ? '↺ Replay' : '▶ Watch');
  set('next', stage >= 2 && !known ? 'Forecast' : stage >= 5 ? 'Start again' : 'Next clue →');
  $('outcome').hidden = $('reveal').hidden = !known;
  $('quiz').hidden = known;
  set('heading', known ? 'Forecast check' : 'Your forecast');
  let attempts = log.filter((x) => x !== undefined).length,
    score = log.filter((x, i) => x === skies[i].answer).length;
  set('score', score + ' / ' + attempts + ' correct');
  if (!attempts) set('score', '4 skies');
  if (known) {
    set('result', s.name);
    set('pick', 'You chose “' + choices[log[day]] + '”.');
    set(
      'answer',
      log[day] === s.answer ? 'Good call.' : 'This time, ' + choices[s.answer].toLowerCase() + '.',
    );
    set('lesson', s.why);
    set('again', attempts < 4 ? 'Next sky →' : 'Review next sky →');
  }
  set(
    'log',
    attempts
      ? skies
          .map((s, i) =>
            log[i] === undefined
              ? ''
              : 'Sky ' +
                (i + 1) +
                '   ·   ' +
                choices[log[i]] +
                '   →   ' +
                s.name +
                (log[i] === s.answer ? '  ✓' : ''),
          )
          .filter(Boolean)
          .join('\n')
      : 'Your predictions will appear here. Try comparing the first sky with the third.',
  );
  draw(clock);
}
function wisps(c, w, h, t, strength) {
  seed = 128;
  c.save();
  c.scale(w / 1000, h / 400);
  for (let j = 0; j < 12; j++) {
    let x = random() * 1100 - 185 + 12 * Math.sin(t * 0.12),
      y = random() * 154 + 42,
      r = 80 + random() * 180;
    for (let i = 0; i < 58; i++) {
      let dy = random() * 17,
        dx = random() * r * 0.47;
      c.beginPath();
      c.moveTo(x + dx, y + dy);
      c.bezierCurveTo(
        x + r * 0.38,
        y + dy + 7,
        x + r * 0.74,
        y + dy - 32,
        x + r * (1 + random() * 0.36),
        y - 47 + dy + random() * 8,
      );
      c.strokeStyle = 'rgba(255,255,255,' + strength * (0.012 + random() * 0.046) + ')';
      c.lineWidth = 0.5 + random() * 1.4;
      c.stroke();
    }
  }
  c.restore();
}
function draw(t) {
  clock = t;
  const q = surface('sky');
  if (!q) return;
  const { c, w, h } = q,
    p = stage,
    base = h * 0.816,
    x = w * 0.73,
    y = h * 0.26;
  const warm = day === 0,
    cold = day === 1,
    shower = day === 3;
  const grey = warm
    ? bounded(p * 0.32)
    : cold
      ? bounded(1 - Math.abs(p - 2.85) * 0.56)
      : shower
        ? 0.24 * bounded(p - 1)
        : 0;
  c.fillStyle = grad(c, 0, 0, h, ['#135494', '#5aa5dc', '#d2e8f0', '#ffeacb']);
  c.fillRect(0, 0, w, h);
  c.globalAlpha = grey;
  c.fillStyle = grad(c, 0, 0, h, ['#576576', '#97a7ba', '#e2e3de']);
  c.fillRect(0, 0, w, h);
  c.globalAlpha = 1;
  sun(c, x, y, 14, 1 - grey * 0.65);
  if (warm || day === 2) wisps(c, w, h, t, bounded(1 - p * (warm ? 0.41 : 0.33)));
  if (warm && p > 0 && p < 2) {
    c.save();
    c.globalAlpha = (1 - Math.abs(1 - p)) * 0.64;
    let halo = c.createRadialGradient(x, y, h * 0.18, x, y, h * 0.25);
    ['#fff0', '#ffd4a8a8', '#fffcd8ce', '#ceecff70', '#ffffff00'].forEach((s, i) =>
      halo.addColorStop(i / 4, s),
    );
    c.fillStyle = halo;
    c.fillRect(0, 0, w, h);
    c.restore();
  }
  if (grey > 0) {
    c.globalAlpha = grey;
    c.drawImage(cloudsheet, -w * 0.1 + Math.sin(t * 0.1) * w * 0.05, 0, w * 1.2, h);
    c.globalAlpha = 1;
  }
  if (cold || shower) {
    const move = Math.sin(t * 0.09) * 0.015;
    for (let j = -1; j < 5; j++) {
      let x1 = w * (0.04 + j * 0.26 + move),
        u = Math.min(0.55, w / 1310) * (0.67 + 0.24 * Math.cos(j * 5));
      cloud(c, 90, x1, h * 0.651, u, 0.82);
    }
    const amount = bounded((p + 0.2) / 2.4) * bounded((4.4 - p) / 1.25);
    if (cold)
      for (let i = 0; i < 6; i++)
        cloud(
          c,
          [228, 180, 294, 132, 228, 294][i],
          w * (0.035 + 0.2 * i + move),
          h * 0.66,
          Math.min(w / 1360, h / 525) * (0.35 + 0.65 * amount) * (0.91 + 0.14 * Math.sin(i * 4)),
          amount,
        );
    if (shower) {
      cloud(c, 180, w * (0.1 + 0.08 * p), h * 0.63, Math.min(w / 1000, 0.57), bounded(0.35 + p * 0.32));
      cloud(
        c,
        294,
        w * (0.04 + 0.174 * p + move),
        h * 0.64,
        Math.min(w / 1200, h / 580),
        bounded((p - 0.6) * 0.8),
      );
    }
  }
  if (warm && p > 2)
    for (let j = 0; j < 5; j++)
      cloud(
        c,
        54,
        w * (0.24 * j + 0.01 * Math.sin(t * 0.09)),
        h * 0.62,
        Math.min(0.58, w / 1100),
        0.38 * bounded(p - 2),
      );
  const rain = warm
    ? bounded(p - 2) * bounded(5 - p)
    : cold
      ? bounded(1 - Math.abs(p - 3) * 1.62)
      : shower
        ? bounded(p - 1) * bounded((4 - p) * 2)
        : 0;
  ground(c, w, h, base, grey * 0.31 + rain * 0.12);
  if (warm || cold) mist(c, w, h, h * 0.734, h * 0.32, 'rgba(178,193,209,' + grey * 0.69 + ')');
  if (rain) {
    const pos = shower ? w * (0.04 + 0.174 * p) : w * 0.5,
      span = shower ? w * 0.155 : w * 0.66;
    c.save();
    c.translate(pos, h * 0.57);
    c.transform(1, 0, -0.22, 1, 0, 0);
    c.globalAlpha = rain;
    c.translate(0, h * 0.18);
    c.scale(span, h * 0.23);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    ['#233d5899', '#29445b90', '#213a565b', '#42596e2c', '#233d5800'].forEach((s, i) =>
      g.addColorStop(i / 4, s),
    );
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
    if (!shower || Math.abs(p - 3) < 0.65) {
      c.save();
      seed = 26;
      c.globalAlpha = rain * (shower ? bounded(1 - Math.abs(p - 3) * 1.6) : 1);
      for (let i = 0; i < (warm ? 450 : 900); i++) {
        let xx = random() * w,
          yy = h * ((random() + t * (0.75 + 0.5 * random())) % 1);
        path(
          c,
          [
            [xx, yy],
            [xx - (warm ? 2 : 6), yy + (warm ? 8 : 16)],
          ],
          '#dbe9f463',
          0.9,
        );
      }
      c.restore();
    }
  }
}
buttons(
  'days',
  skies.map((s, i) => 'Sky ' + (i + 1)),
  choose,
);
const order = [3, 0, 2, 1];
buttons(
  'answers',
  order.map((i) => choices[i]),
  (i) => predict(order[i]),
);
[...$('answers').children].forEach((b, i) => (b.dataset.n = 'ABCD'[i]));
$('clear').onclick = () => {
  log = [];
  choose(0);
};
$('again').onclick = () => {
  let n = skies.findIndex((s, i) => log[i] === undefined);
  choose(n < 0 ? (day + 1) % 4 : n);
};
$('play').onclick = () => {
  if (stage >= (answered() ? 5 : 2)) stage = 0;
  playing = !playing;
  refresh();
};
$('progress').oninput = (e) => {
  playing = false;
  stage = e.target.value / 200;
  refresh();
};
$('next').onclick = () => {
  playing = false;
  if (stage >= 2 && !answered()) {
    $('answers').firstChild.focus();
  } else stage = stage >= 5 ? 0 : Math.floor(stage) + 1;
  refresh();
};
$('angle').oninput = (e) => {
  angle = +e.target.value;
  route();
};
$('speed').oninput = (e) => {
  speed = +e.target.value;
  route();
};
$('reset').onclick = resetRoute;
new ResizeObserver(mapView).observe($('map'));
choose(0);
start((dt) => {
  if (playing) {
    let end = answered() ? 5 : 2;
    stage = Math.min(end, stage + dt * 0.31);
    playing = stage < end;
    refresh();
  }
  return false;
}, draw);
