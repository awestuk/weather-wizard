let land = document.createElement('canvas'),
  lc = land.getContext('2d'),
  seed = 1;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
function poly(c, pts, col) {
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath();
  c.fillStyle = col;
  c.fill();
}
function grad(c, x, y, t, stops) {
  let g = c.createLinearGradient(x, y, x, t);
  stops.forEach((v, i) => g.addColorStop(i / (stops.length - 1), v));
  return g;
}
function jag(arr, amp = 1, step = 2) {
  let out = [];
  function split(x, y, u, v, a) {
    if (u - x < step) {
      out.push(x, y);
      return;
    }
    let j = (x + u) / 2,
      k = (y + v) / 2 + (random() - 0.5) * a;
    split(x, y, j, k, a * 0.61);
    split(j, k, u, v, a * 0.61);
  }
  for (let i = 0; i < arr.length - 2; i += 2) split(...arr.slice(i, i + 4), amp);
  return out.concat(arr.slice(-2));
}
function buildLand(ridge) {
  seed = 8231;
  land.width = 2880;
  land.height = 1224;
  let c = lc;
  c.scale(1.8, 1.8);
  function fill(p, col, a = 1) {
    c.globalAlpha = a;
    poly(c, p, col);
    c.globalAlpha = 1;
  }
  function path(p, col, w) {
    c.beginPath();
    for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  }
  function pine(x, y, h, color, lit = false) {
    let w = h * (0.105 + random() * 0.08);
    let a = [x, y - h],
      b = [];
    for (let j = 1; j <= 10; j++) {
      let r = (j * w) / 10,
        yy = y - h + j * h * 0.093;
      a.push(x - r * 0.36, yy - h * 0.075, x - r * (random() * 0.4 + 0.74), yy);
      b.unshift(x + r * (random() * 0.5 + 0.63), yy, x + r * 0.4, yy - h * 0.075);
    }
    fill(a.concat([x + w * 0.08, y], b), color);
    if (lit) fill(a.concat([x, y]), '#d6cb68', random() * 0.2);
  }
  function range(points, a, col, shade, ice = false) {
    let p = jag(points, a);
    fill(p.concat([1600, 680, 0, 680]), col);
    c.save();
    c.clip();
    for (let i = 0; i < p.length - 4; i += 4) {
      let x = p[i],
        y = p[i + 1],
        height = 590 - y,
        len = (random() * 0.7 + 0.18) * height;
      let sector = [x, y, x + 10, y - 6, x + len * 0.72, y + len * 0.54, x + len * 0.72 + 22, y + len];
      fill(sector, shade, random() * 0.34);
    }
    for (let i = 2; i < points.length - 2; i += 2) {
      let x = points[i],
        y = points[i + 1],
        d = 565 - y;
      if (y > points[i - 1] || y > points[i + 3]) continue;
      let line = jag([0, 0, 50, -9, 110, 0], 17);
      let rim = line.map((v, k) => (k % 2 ? y + v + (line[k - 1] / 110) * d : x + v * d * 0.002));
      fill(
        rim.concat([x + d * 1.08, y + d * 0.87, x + d * 2, y + d, x + 200, y - 25, x, y - 5]),
        shade,
        0.48,
      );
      if (ice && d > 153) {
        for (let j = 0; j < 28; j++) {
          let dx = random() - 0.68,
            Y = y + Math.abs(dx) * d * 0.75,
            X = x + dx * d,
            L = d * (0.06 + random() * 0.19);
          fill(
            [
              X,
              Y - 15,
              X - 7,
              Y + 2,
              X - L * 0.65,
              Y + L,
              X + 3,
              Y + L * 0.2,
              X + 11,
              Y + L * 0.55,
              X + 8,
              Y,
            ],
            dx > 0 ? '#a9c5d7' : '#fffbef',
            0.75,
          );
        }
      }
    }
    c.restore();
  }
  range(
    [
      0, 444, 75, 471, 152, 443, 293, 488, 412, 461, 536, 493, 609, 484, 738, 508, 842, 488, 954, 507,
      1042, 471, 1082, 487, 1203, 438, 1341, 473, 1506, 438, 1600, 446,
    ],
    19,
    '#9ebac5',
    '#7093ad',
  );
  let d = ridge * 0.089;
  if (d)
    range(
      [
        0,
        540,
        448,
        517,
        592,
        508 - d * 0.17,
        693,
        512 - d * 0.32,
        828,
        499 - d * 0.75,
        869,
        511 - d * 0.64,
        982,
        507 - d,
        1030,
        494 - d * 0.79,
        1088,
        500 - d * 0.64,
        1171,
        505 - d * 0.83,
        1396,
        489 - d * 0.23,
        1600,
        505,
      ],
      13 + d * 0.135,
      grad(c, 500, 498 - d, 560, ['#758daa', '#809cb0', '#9fb6b8']),
      '#294e72',
      true,
    );
  range(
    [
      0, 416, 190, 445, 362, 507, 435, 498, 623, 518, 685, 510, 828, 538, 982, 502, 1058, 516, 1150, 484,
      1238, 493, 1360, 453, 1490, 470, 1600, 444,
    ],
    12,
    '#7395a2',
    '#456f88',
  );
  function hill(p, a, col, tree, ht) {
    let q = jag(p, a);
    fill(q.concat([1600, 691, 0, 691]), col);
    for (let i = 0; i < q.length - 2; i += 2) {
      let x = q[i],
        y = q[i + 1];
      if (tree) pine(x, y + 2, (0.15 + random()) * ht, tree);
    }
  }
  hill(
    [
      0, 434, 108, 457, 230, 495, 340, 488, 496, 530, 583, 525, 715, 541, 969, 554, 1081, 538, 1280, 511,
      1440, 477, 1600, 483,
    ],
    10,
    '#537e83',
    '#527779',
    7,
  );
  hill(
    [
      0, 493, 376, 511, 580, 549, 734, 540, 853, 555, 1010, 542, 1129, 546, 1280, 515, 1420, 513, 1600,
      452,
    ],
    7,
    grad(c, 0, 525, 609, ['#78a191', '#b2bc7b']),
    '#558277',
    4,
  );
  fill([0, 564, 1600, 552, 1600, 680, 0, 680], grad(c, 0, 545, 690, ['#bfc782', '#97a456', '#779448']));
  for (let j = 0; j < 115; j++) {
    let x = random() * 1600,
      y = 554 + random() * 126,
      h = 4 + (y - 551) * 0.115,
      u = random() * 127;
    fill(
      [x, y, x + u, y - h * 0.21, x + u + h * 3, y + h, x + 10, y + h * 1.15],
      ['#fff2a2', '#f0ce6a', '#477c50', '#819b46', '#c49c36'][j % 5],
      0.15 + random() * 0.58,
    );
    if (j % 3 === 0) for (let i = 0; i < u; i += 2) pine(x + i, y + 2, random() * h * 0.68, '#527441');
  }
  for (let i = 0; i < 6500; i++) {
    let x = random() * 1600,
      y = 556 + random() * 124;
    c.fillStyle = i % 2 ? '#77492a20' : '#fff69b4d';
    c.fillRect(x, y, random() * 8, 0.7);
  }
  function river(y) {
    let z = (y - 551) / 129;
    return 852 + Math.sin(1.12 + z * 9) * (45 + z * 112) - 42 * z;
  }
  let left = [],
    right = [];
  for (let y = 551; y <= 685; y++) {
    let x = river(y),
      r = (y - 551) / 129,
      a = 2 + 46 * r * r + random() * 2;
    left.push(x - a, y);
    right.unshift(x + a, y);
  }
  let stream = left.concat(right);
  path(stream, '#567651', 7);
  path(stream, '#f2dea2', 3);
  fill(stream, grad(c, 0, 550, 684, ['#e6efe3', '#8cc4d3', '#559eaf']));
  c.save();
  c.clip();
  for (let j = 0; j < 420; j++) {
    let y = 550 + random() * 135,
      x = river(y);
    c.fillStyle = j % 3 ? '#fffcdc85' : '#4f91ad72';
    c.fillRect(x - 80 + random() * 148, y, random() * 29, 0.9);
  }
  c.restore();
  function grove(x, y, n, h, col) {
    for (let i = 0; i < n; i++) {
      let X = x + i * 1.7,
        Y = y + random() * 4;
      pine(
        X,
        Y,
        (0.24 + random()) * h * (0.8 + 0.22 * Math.cos(i * 0.23)),
        col || ['#355945', '#58733f', '#517539', '#264e42'][i % 4],
        true,
      );
    }
  }
  for (let i = 0; i < 112; i++) {
    let x = 350 + random() * 1000,
      y = 555 + random() * 112;
    if (Math.abs(x - river(y)) > 110) grove(x, y, 6 + random() * 20, 5 + (y - 550) * 0.093);
  }
  function hut(x, y, z) {
    c.save();
    c.translate(x, y);
    c.scale(z, z);
    fill([-19, 1, 20, 1, 30, 4, -12, 4], '#354d38', 0.65);
    fill([-13, 0, -13, -10, 10, -10, 10, 0], '#fff1cd');
    fill([4, 0, 4, -10, 11, -17, 17, -10, 17, 0], '#b89968');
    fill([-17, -8, -11, -17, 11, -17, 4, -8], '#b8502b');
    fill([4, -8, 11, -17, 19, -8, 11, -14], '#713820');
    for (let i = -11; i < 3; i += 6) fill([i, -6, i + 3, -6, i + 3, -2, i, -2], '#305055');
    fill([9, 0, 9, -8, 13, -8, 13, 0], '#5c4134');
    c.restore();
  }
  grove(1033, 606, 61, 19);
  hut(1067, 610, 0.8);
  hut(1098, 613, 1.1);
  hut(1127, 607, 0.65);
  hut(715, 573, 0.44);
  hut(689, 573, 0.55);
  hut(662, 574, 0.4);
  function side(p, h, col, tint) {
    let q = jag(p, 14, 4);
    fill(q.concat([q[q.length - 2], 691, q[0], 691]), col);
    for (let i = 0; i < q.length; i += 2) pine(q[i], q[i + 1] + 4, h * (0.25 + random()), col);
    for (let i = 0; i < 1200; i++) {
      let j = Math.floor(random() * (q.length / 2)) * 2;
      let x = q[j],
        y = q[j + 1] + random() * 135;
      pine(x, y, h * (0.45 + random() * 0.65), i % 3 ? tint : col, true);
    }
  }
  side([0, 509, 144, 527, 225, 546, 361, 556, 508, 588, 639, 608, 693, 690], 19, '#376355', '#477459');
  side(
    [1100, 687, 1143, 643, 1227, 589, 1317, 575, 1396, 540, 1484, 530, 1600, 499],
    22,
    '#355e51',
    '#386957',
  );
  side([0, 553, 127, 589, 284, 611, 409, 659, 603, 694], 44, '#1f443b', '#285447');
  side([1136, 703, 1319, 641, 1452, 602, 1600, 569], 56, '#193f39', '#265044');
  for (let i = 0; i < 90; i++) {
    let x = random() * 1600,
      d = Math.abs(x - 817);
    if (d > 300) pine(x, 701, (d - 290) * random() * 0.32 + 12, i % 2 ? '#132f2e' : '#1a3731', true);
  }
}
