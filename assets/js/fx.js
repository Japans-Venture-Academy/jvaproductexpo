/* JVA Startup Product Expo 2026: home-page About "flight"
   canvas scene of point-cloud worlds, a rocket in orbit, warp stars
   between stations, holo cards and a bottom progress bar */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 1024px)");
  const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&@*+=?!<>{}[]/";
  const pick = s => s[(Math.random() * s.length) | 0];
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  /* text decrypt: random glyphs settle into the real text from left to right */
  const scramble = (el, dur = 650) => {
    if (!el) return;
    const final = el.dataset.final || (el.dataset.final = el.textContent);
    if (reduce) { el.textContent = final; return; }
    const t0 = performance.now();
    const step = now => {
      const p = clamp((now - t0) / dur, 0, 1), done = Math.floor(p * final.length);
      let s = final.slice(0, done);
      for (let i = done; i < final.length; i++) s += final[i] === " " ? " " : pick(GLYPHS);
      el.textContent = s;
      if (p < 1) requestAnimationFrame(step); else el.textContent = final;
    };
    requestAnimationFrame(step);
  };

  /* =====================================================================
     ABOUT FLIGHT
     ===================================================================== */
  (function flight() {
    const track = $("#about-track"), canvas = $("#space");
    if (!track || !canvas) return;
    const ctx = canvas.getContext("2d");
    const term = $("#term"), hud = $("#hud"), cards = $$(".hud__card", track), bar = $("#sprogress");
    const n = cards.length;
    if (bar) bar.style.setProperty("--n", n);
    const LABELS = { globe: "TOKYO", ringed: "CURRICULUM", network: "MENTOR NETWORK", station: "SHIBUYA STATION", galaxy: "IN ACTION", star: "COHORT 08" };

    /* ---------- worlds: point clouds in unit space ---------- */
    const TAU = Math.PI * 2;
    const fib = (N, rad = 1) => Array.from({ length: N }, (_, i) => {
      const y = 1 - (i + .5) * 2 / N, r = Math.sqrt(1 - y * y), p = i * 2.399963;
      return [Math.cos(p) * r * rad, y * rad, Math.sin(p) * r * rad];
    });
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    const norm = ([x, y, z]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };

    // pts: [x, y, z, colorGroup, size, alpha]; grouped by colour for fewer state changes
    const world = (pts, colors, opts = {}) => {
      const order = pts.map((p, i) => i).sort((a, b) => pts[a][3] - pts[b][3]);
      const remap = new Int32Array(pts.length);
      order.forEach((old, i) => { remap[old] = i; });
      const N = pts.length, P = new Float32Array(N * 3), G = new Uint8Array(N), S = new Float32Array(N), A = new Float32Array(N);
      order.forEach((old, i) => { const p = pts[old]; P[i * 3] = p[0]; P[i * 3 + 1] = p[1]; P[i * 3 + 2] = p[2]; G[i] = p[3]; S[i] = p[4]; A[i] = p[5]; });
      const w = { N, P, G, S, A, colors, sx: new Float32Array(N), sy: new Float32Array(N), sz: new Float32Array(N),
        yaw: Math.random() * TAU, pitch: .35, spin: .12, scale: 1, body: 1, ...opts };
      if (w.edges) w.edges = w.edges.map(([a, b]) => [remap[a], remap[b]]);
      return w;
    };

    const BUILD = {
      globe() {
        const land = (x, y, z) => Math.sin(2.1 * x + .3) + .9 * Math.sin(2.7 * y + 1.1) + .8 * Math.sin(3.3 * z + 2.1) + .5 * Math.sin(4.1 * (x + y) + .4) + .35 * Math.sin(5.3 * (y - z) + 1.7);
        const pts = fib(1600).map(([x, y, z]) => (land(x, y, z) > .45 ? [x, y, z, 0, 1.8, 1] : [x, y, z, 1, 1.35, .72]));
        const lat = 35.68 * Math.PI / 180, lon = 139.7 * Math.PI / 180;
        return world(pts, ["255,255,255", "255,70,55"], { pitch: .42, spin: .14, atmo: "255,60,40",
          marker: [Math.cos(lat) * Math.cos(lon), -Math.sin(lat), Math.cos(lat) * Math.sin(lon)] });
      },
      ringed() {
        const pts = fib(950).map(([x, y, z]) => [x, y, z, 0, 1.45, .4 + .45 * (.5 + .5 * Math.sin(y * 10 + .6))]);
        for (const [a, b, N] of [[1.42, 1.62, 700], [1.72, 1.95, 820], [2.02, 2.14, 360]])
          for (let i = 0; i < N; i++) { const r = a + Math.random() * (b - a), t = Math.random() * TAU; pts.push([Math.cos(t) * r, gauss() * .012, Math.sin(t) * r, 1, 1.05, .5]); }
        for (let i = 0; i < 12; i++) { const t = i / 12 * TAU; pts.push([Math.cos(t) * 1.84, 0, Math.sin(t) * 1.84, 2 + ((i / 3) | 0), 3.6, 1]); }   // 12 lectures, 4 tracks
        return world(pts, ["255,148,102", "255,214,200", "255,77,58", "167,139,250", "255,255,255", "255,148,102"], { pitch: .4, spin: .16, scale: .7, atmo: "255,120,80" });
      },
      network() {
        const t = (1 + Math.sqrt(5)) / 2;
        const V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(norm);
        const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
        const mid = {};
        const m = (a, b) => { const k = a < b ? `${a}_${b}` : `${b}_${a}`; if (mid[k] == null) mid[k] = V.push(norm([(V[a][0] + V[b][0]) / 2, (V[a][1] + V[b][1]) / 2, (V[a][2] + V[b][2]) / 2])) - 1; return mid[k]; };
        const F2 = [];
        for (const [a, b, c] of F) { const ab = m(a, b), bc = m(b, c), ca = m(c, a); F2.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); }
        const E = new Map();
        for (const [a, b, c] of F2) for (const [p, q] of [[a, b], [b, c], [c, a]]) E.set(p < q ? p * 1000 + q : q * 1000 + p, [Math.min(p, q), Math.max(p, q)]);
        const pts = V.map(([x, y, z], i) => [x, y, z, i % 4 === 0 ? 1 : 0, i % 4 === 0 ? 3.4 : 2.2, 1]);
        fib(650, .97).forEach(([x, y, z]) => pts.push([x, y, z, 2, 1, .16]));
        return world(pts, ["255,255,255", "255,60,45", "255,140,120"], { pitch: .32, spin: .2, body: .95, atmo: "255,60,40", edges: [...E.values()],
          pulses: Array.from({ length: 7 }, () => ({ e: 0, t: Math.random(), sp: .5 + Math.random() * .6 })) });
      },
      station() {
        const pts = [];
        for (let i = 0; i < 1300; i++) {
          const u = Math.random() * TAU, v = Math.random() * TAU, win = (Math.floor(u / TAU * 24) % 3 === 0) && Math.cos(v) > .3;
          pts.push([(1.5 + .15 * Math.cos(v)) * Math.cos(u), .15 * Math.sin(v), (1.5 + .15 * Math.cos(v)) * Math.sin(u), win ? 2 : 0, win ? 1.7 : 1.25, win ? 1 : .75]);
        }
        fib(320, .42).forEach(([x, y, z]) => pts.push([x, y, z, 0, 1.4, .9]));
        for (let k = 0; k < 4; k++) { const u = k * Math.PI / 2 + .3; for (let j = 0; j < 26; j++) { const rr = .42 + j / 25; pts.push([Math.cos(u) * rr, 0, Math.sin(u) * rr, 1, 1.3, .8]); } }
        for (let j = 0; j < 30; j++) pts.push([0, -.9 + j / 29 * 1.8, 0, 1, 1.2, .7]);
        return world(pts, ["225,232,255", "147,197,253", "255,40,30"], { pitch: .62, spin: .3, scale: .78, body: .42, atmo: "147,197,253", blink: 2 });
      },
      galaxy() {
        const pts = [];
        for (let i = 0; i < 1900; i++) {
          const arm = i % 2, t = Math.pow(Math.random(), .65), r = .08 + t * 2.05, a = arm * Math.PI + r * 2.5 + gauss() * .45 / (1 + r * 1.5), y = gauss() * .07 * (2.2 - r);
          const core = r < .45;
          pts.push([Math.cos(a) * r, y, Math.sin(a) * r, core ? 0 : (Math.random() < .25 ? 2 : 1), core ? 1.5 : 1.25, core ? .9 : .4 + .5 * (1 - t)]);
        }
        return world(pts, ["255,236,226", "255,80,62", "255,160,120"], { pitch: 1.05, spin: .1, scale: .62, body: 0, core: "255,190,160" });
      },
      star() {
        const pts = fib(1600).map(([x, y, z]) => [x, y, z, (Math.sin(x * 5 + y * 3) + Math.sin(z * 6 - y * 2)) > .9 ? 1 : 0, 1.5, .85]);
        const moons = Array.from({ length: 8 }, (_, i) => ({ r: 1.5 + i * .12, inc: (((i * .37) % 1) - .5) * .9, ph: i * .9, sp: .9 - i * .06, red: i === 7, trail: [] }));
        return world(pts, ["255,59,43", "255,176,138"], { pitch: .25, spin: .1, scale: .82, isStar: true, moons, atmo: "255,40,30", animate: true });
      }
    };
    const worlds = cards.map(c => (BUILD[c.dataset.world] || BUILD.globe)());

    /* ---------- rocket + sprites ---------- */
    /* 3D rocket: a lathed body (tail -> nose), three swept fins and a porthole,
       flat-shaded with a key light, specular and a red rim light, painter-sorted */
    const MAT = [[236, 236, 242], [233, 29, 29], [208, 22, 28], [74, 74, 86]];   // hull, red, fin, metal
    const PROF = [[-.62, .082, 3], [-.57, .062, 3], [-.53, .048, 3], [-.5, .105, 0], [-.42, .127, 0], [-.25, .136, 0],
      [-.05, .137, 1], [.01, .137, 0], [.18, .131, 0], [.26, .12, 1], [.34, .098, 1], [.41, .07, 1], [.47, .04, 1], [.51, .014, 1], [.525, 0, 1]];
    const RK_FACES = (() => {
      const SEG = 22, faces = [];
      for (let j = 0; j < PROF.length - 1; j++) {
        const [y1, r1, m] = PROF[j], [y2, r2] = PROF[j + 1], dy = y2 - y1, dr = r2 - r1, nl = Math.hypot(dy, dr) || 1;
        for (let k = 0; k < SEG; k++) {
          const a1 = k / SEG * TAU, a2 = (k + 1) / SEG * TAU, am = (a1 + a2) / 2;
          faces.push({ m, two: false,
            v: [[Math.cos(a1) * r1, y1, Math.sin(a1) * r1], [Math.cos(a2) * r1, y1, Math.sin(a2) * r1], [Math.cos(a2) * r2, y2, Math.sin(a2) * r2], [Math.cos(a1) * r2, y2, Math.sin(a1) * r2]],
            n: [Math.cos(am) * dy / nl, -dr / nl, Math.sin(am) * dy / nl] });
        }
      }
      for (let f = 0; f < 3; f++) {
        const a = Math.PI / 6 + f * TAU / 3, c = Math.cos(a), sn = Math.sin(a);
        faces.push({ m: 2, two: true, n: [-sn, 0, c],
          v: [[.128, -.2], [.31, -.45], [.31, -.6], [.118, -.5]].map(([r, y]) => [c * r, y, sn * r]) });
      }
      return faces;
    })();
    const WINDOW = Array.from({ length: 18 }, (_, i) => { const t = i / 18 * TAU; return [Math.cos(t) * .052, .12 + Math.sin(t) * .052, .141]; });
    const LIGHT = norm([-.45, -.62, .64]), HALF = norm([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
    const drawHull = rk => {
      const { X, Y, Z, S } = rk, T = v => [X[0] * v[0] + Y[0] * v[1] + Z[0] * v[2], X[1] * v[0] + Y[1] * v[1] + Z[1] * v[2], X[2] * v[0] + Y[2] * v[1] + Z[2] * v[2]];
      const list = [];
      for (const f of RK_FACES) {
        let n = T(f.n);
        if (!f.two && n[2] <= 0) continue;
        if (f.two && n[2] < 0) n = [-n[0], -n[1], -n[2]];
        const pts = f.v.map(T);
        list.push([(pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4, pts, n, f.m]);
      }
      list.sort((a, b) => a[0] - b[0]);
      ctx.lineJoin = "round"; ctx.lineWidth = .8; ctx.globalAlpha = 1;
      for (const [, pts, n, m] of list) {
        const dif = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
        const spec = Math.pow(Math.max(0, n[0] * HALF[0] + n[1] * HALF[1] + n[2] * HALF[2]), m === 0 ? 38 : 22) * (m === 3 ? .45 : .9);
        const rim = Math.pow(1 - Math.max(0, n[2]), 2.4) * .6, b = MAT[m], k = .26 + .82 * dif;
        const col = `rgb(${Math.min(255, b[0] * k + 255 * spec + 255 * rim) | 0},${Math.min(255, b[1] * k + 255 * spec + 60 * rim) | 0},${Math.min(255, b[2] * k + 255 * spec + 40 * rim) | 0})`;
        ctx.fillStyle = col; ctx.strokeStyle = col;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(rk.x + x * S, rk.y + y * S) : ctx.moveTo(rk.x + x * S, rk.y + y * S)));
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      // porthole: dark glass, steel ring, a glint
      const wn = T([0, 0, 1]);
      if (wn[2] > .05) {
        const wp = WINDOW.map(T);
        ctx.beginPath();
        wp.forEach(([x, y], i) => (i ? ctx.lineTo(rk.x + x * S, rk.y + y * S) : ctx.moveTo(rk.x + x * S, rk.y + y * S)));
        ctx.closePath();
        ctx.fillStyle = "#0d1430"; ctx.fill();
        ctx.lineWidth = Math.max(1, S * .02); ctx.strokeStyle = "#c9ccd8"; ctx.stroke();
        const g = T([-.018, .1, .142]);
        ctx.globalAlpha = .85 * wn[2]; ctx.fillStyle = "#9fb8ff";
        ctx.beginPath(); ctx.arc(rk.x + g[0] * S, rk.y + g[1] * S, Math.max(1, S * .014), 0, TAU); ctx.fill();
        ctx.globalAlpha = 1;
      }
    };
    const sprite = stops => {
      const c = document.createElement("canvas"); c.width = c.height = 64;
      const g = c.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      stops.forEach(([o, col]) => gr.addColorStop(o, col));
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
      return c;
    };
    const SP_HOT = sprite([[0, "rgba(255,255,255,1)"], [.25, "rgba(255,230,160,.9)"], [.6, "rgba(255,140,60,.35)"], [1, "rgba(255,60,30,0)"]]);
    const SP_FIRE = sprite([[0, "rgba(255,170,90,.9)"], [.4, "rgba(255,70,40,.45)"], [1, "rgba(200,20,10,0)"]]);
    const SP_GLOW = sprite([[0, "rgba(255,90,60,.6)"], [1, "rgba(255,40,20,0)"]]);
    const sparks = [];

    /* ---------- stars ---------- */
    const NS = 340, stX = new Float32Array(NS), stY = new Float32Array(NS), stZ = new Float32Array(NS);
    const seed = i => { stX[i] = (Math.random() - .5) * 3.2; stY[i] = (Math.random() - .5) * 2.4; };
    for (let i = 0; i < NS; i++) { seed(i); stZ[i] = .05 + Math.random() * 3; }

    /* ---------- state ---------- */
    let W = 0, H = 0, dpr = 1, ax = 0, ay = 0, R0 = 100, vpx = 0, vpy = 0;
    let camZ = 0, target = 0, theta = 0, time = 0, last = performance.now();
    let running = false, inView = false, mx = 0, my = 0, smx = 0, smy = 0, lock = 0;

    const layout = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.75);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      const cr = canvas.getBoundingClientRect();
      if (desktop.matches) {
        const l = term.getBoundingClientRect().right - cr.left, r = hud.getBoundingClientRect().left - cr.left;
        ax = (l + r) / 2; ay = H * .55;
        R0 = clamp(Math.min((r - l) * .34, H * .17), 70, 150);
        vpx = ax + R0 * .55; vpy = ay - H * .3;
      } else {
        ax = W * .5; ay = H * .25;
        R0 = clamp(Math.min(W * .25, H * .15), 60, 120);
        vpx = ax + W * .1; vpy = H * .06;
      }
      if (!running) render(0, 0, 0);
    };

    /* ---------- drawing ---------- */
    const drawFlames = rk => {
      ctx.globalCompositeOperation = "lighter";
      for (const p of sparks) {
        const k = p.life / p.max, img = k < .35 ? SP_HOT : SP_FIRE, sz = p.size * (.6 + k * 1.4);
        ctx.globalAlpha = (1 - k) * .9;
        ctx.drawImage(img, p.x - sz / 2, p.y - sz / 2, sz, sz);
      }
      const g = rk.S * .45 + rk.boost * 18;
      ctx.globalAlpha = .9;
      ctx.drawImage(SP_GLOW, rk.nx - g, rk.ny - g, g * 2, g * 2);
      ctx.drawImage(SP_HOT, rk.nx - g * .3, rk.ny - g * .3, g * .6, g * .6);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };
    const drawRocket = rk => {
      if (rk.Y[2] > 0) { drawFlames(rk); drawHull(rk); }      // nose toward us: exhaust sits behind the hull
      else { drawHull(rk); drawFlames(rk); }
    };

    const project = (w, x, y, z, cx, cy, k, cyw, syw, cp, sp) => {
      const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw;
      return [cx + x1 * k, cy + (y * cp + z1 * sp) * k, -y * sp + z1 * cp];
    };

    const drawWorld = (w, cx, cy, R, alpha, rk) => {
      const { N, P, G, S, A, sx, sy, sz } = w;
      const yaw = w.yaw + smx * .35, cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(w.pitch), sp = Math.sin(w.pitch);
      const k = R * w.scale, sizeK = clamp(R / 150, .55, 1.3);
      for (let i = 0; i < N; i++) {
        const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
        const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw;
        sx[i] = cx + x1 * k; sy[i] = cy + (y * cp + z1 * sp) * k; sz[i] = -y * sp + z1 * cp;
      }
      const pass = front => {
        let g = -1;
        for (let i = 0; i < N; i++) {
          const z = sz[i];
          if ((z >= 0) !== front) continue;
          let a = A[i] * alpha * (front ? .5 + .5 * z : .16 + .18 * (1 + z));
          if (w.animate) a *= .55 + .45 * Math.sin(P[i * 3 + 1] * 7 + P[i * 3] * 3 + time * 1.3);
          if (w.blink === G[i]) a *= Math.sin(time * 4 + i) > .2 ? 1 : .25;
          if (a < .02) continue;
          if (G[i] !== g) { g = G[i]; ctx.fillStyle = `rgb(${w.colors[g]})`; }
          const s = S[i] * sizeK * (front ? 1 + .25 * z : .85);
          ctx.globalAlpha = a > 1 ? 1 : a;
          ctx.fillRect(sx[i] - s / 2, sy[i] - s / 2, s, s);
          if (S[i] > 3) { ctx.globalAlpha = a * .22; ctx.fillRect(sx[i] - s * 1.5, sy[i] - s * 1.5, s * 3, s * 3); }
        }
      };
      const edges = front => {
        if (!w.edges) return;
        ctx.beginPath();
        for (const [a, b] of w.edges) {
          if (((sz[a] + sz[b]) / 2 >= 0) !== front) continue;
          ctx.moveTo(sx[a], sy[a]); ctx.lineTo(sx[b], sy[b]);
        }
        ctx.globalAlpha = alpha * (front ? .55 : .14);
        ctx.strokeStyle = front ? "rgba(255,120,100,.9)" : "rgba(255,80,60,.8)";
        ctx.lineWidth = front ? 1 : .8;
        ctx.stroke();
      };
      const moons = front => {
        if (!w.moons) return;
        for (const m of w.moons) {
          const a = m.ph + time * m.sp, lx = Math.cos(a) * m.r, lz = Math.sin(a) * m.r, ly = Math.sin(a) * m.r * m.inc;
          const [px, py, pz] = project(w, lx, ly, lz, cx, cy, k, cyw, syw, cp, sp);
          if (m.red) { m.trail.push([px, py]); if (m.trail.length > 16) m.trail.shift(); }
          if ((pz >= 0) !== front) continue;
          const s = (m.red ? 6 : 3.4) * sizeK * (1 + .2 * pz);
          if (m.red) {
            m.trail.forEach(([tx, ty], j) => { ctx.globalAlpha = alpha * j / m.trail.length * .5; ctx.fillStyle = "#ff3b2b"; ctx.fillRect(tx - 1.5, ty - 1.5, 3, 3); });
            ctx.globalAlpha = alpha * .5; ctx.drawImage(SP_GLOW, px - s * 3, py - s * 3, s * 6, s * 6);
          }
          ctx.globalAlpha = alpha * (front ? 1 : .45);
          ctx.fillStyle = m.red ? "#ff1a1a" : "#fff";
          ctx.beginPath(); ctx.arc(px, py, s / 2, 0, TAU); ctx.fill();
        }
      };
      const bodyR = w.body * k;

      ctx.globalCompositeOperation = "lighter";
      if (w.atmo && bodyR) {
        const ag = ctx.createRadialGradient(cx, cy, bodyR * .92, cx, cy, bodyR * 1.45);
        ag.addColorStop(0, `rgba(${w.atmo},${.3 * alpha})`); ag.addColorStop(1, `rgba(${w.atmo},0)`);
        ctx.globalAlpha = 1; ctx.fillStyle = ag;
        ctx.fillRect(cx - bodyR * 1.5, cy - bodyR * 1.5, bodyR * 3, bodyR * 3);
      }
      if (w.core) {
        const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, k * .7);
        cg.addColorStop(0, `rgba(${w.core},${.55 * alpha})`); cg.addColorStop(1, `rgba(${w.core},0)`);
        ctx.globalAlpha = 1; ctx.fillStyle = cg; ctx.fillRect(cx - k, cy - k, k * 2, k * 2);
      }
      pass(false); edges(false); moons(false);
      ctx.globalCompositeOperation = "source-over";
      if (rk && rk.z < 0) drawRocket(rk);
      if (bodyR) {
        const bg = ctx.createRadialGradient(cx - bodyR * .3, cy - bodyR * .35, bodyR * .1, cx, cy, bodyR);
        if (w.isStar) { bg.addColorStop(0, `rgba(255,140,100,${.55 * alpha})`); bg.addColorStop(.6, `rgba(170,20,15,${.75 * alpha})`); bg.addColorStop(1, `rgba(60,4,4,${.9 * alpha})`); }
        else { bg.addColorStop(0, `rgba(58,18,20,${.7 * alpha})`); bg.addColorStop(1, `rgba(8,3,5,${.88 * alpha})`); }
        ctx.globalAlpha = 1; ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(cx, cy, bodyR, 0, TAU); ctx.fill();
      }
      ctx.globalCompositeOperation = "lighter";
      pass(true); edges(true); moons(true);
      if (w.pulses) {
        for (const p of w.pulses) {
          p.t += .016 * p.sp;
          if (p.t >= 1) { p.t = 0; p.e = (Math.random() * w.edges.length) | 0; }
          const [a, b] = w.edges[p.e];
          if ((sz[a] + sz[b]) / 2 < 0) continue;
          const x = sx[a] + (sx[b] - sx[a]) * p.t, y = sy[a] + (sy[b] - sy[a]) * p.t;
          ctx.globalAlpha = alpha * .9; ctx.drawImage(SP_HOT, x - 6, y - 6, 12, 12);
        }
      }
      if (w.marker) {
        const [px, py, pz] = project(w, ...w.marker, cx, cy, k, cyw, syw, cp, sp);
        if (pz > 0) {
          const f = (time * .9) % 1;
          ctx.globalAlpha = alpha * (1 - f); ctx.strokeStyle = "#ff3b2b"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(px, py, 3 + f * 16, 0, TAU); ctx.stroke();
          ctx.globalAlpha = alpha; ctx.drawImage(SP_HOT, px - 7, py - 7, 14, 14);
          ctx.globalCompositeOperation = "source-over";
          ctx.fillStyle = "#fff"; ctx.globalAlpha = alpha * pz;
          ctx.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillText("TOKYO", px + 10, py - 8);
        }
      }
      ctx.globalCompositeOperation = "source-over";
      if (rk && rk.z >= 0) drawRocket(rk);
    };

    const brackets = (cx, cy, R, i, a) => {
      if (a < .02) return;
      const s = R * (1.2 + (1 - a) * .5), L = Math.max(12, R * .16);
      ctx.globalAlpha = a * .7; ctx.strokeStyle = "#ff4d3a"; ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const x = cx + dx * s, y = cy + dy * s;
        ctx.moveTo(x, y + -dy * L); ctx.lineTo(x, y); ctx.lineTo(x + -dx * L, y);
      }
      ctx.stroke();
      ctx.globalAlpha = a * .6; ctx.fillStyle = "#ffd6cc";
      ctx.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(`STATION 0${i + 1} · ${LABELS[cards[i].dataset.world] || ""}`, cx - s, cy - s - 10);
    };

    function render(dt, dz, boost) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const AX = ax + smx * 16, AY = ay + smy * 10;

      // stars: drift when parked, streak when travelling
      const S = Math.min(W, H) * .33, streak = Math.abs(dz) > .002;
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let i = 0; i < NS; i++) {
        stZ[i] -= dz * 1.8 + dt * .035;
        if (stZ[i] < .05) { stZ[i] += 3; seed(i); }
        if (stZ[i] > 3.05) { stZ[i] -= 3; seed(i); }
        const z = stZ[i], x = vpx + stX[i] / z * S, y = vpy + stY[i] / z * S;
        if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
        const a = clamp((3 - z) / 2.4, 0, 1) * .85, s = clamp(1.5 / z, .6, 2.6);
        ctx.globalAlpha = a;
        if (streak) {
          const z2 = z + Math.abs(dz) * 9, x2 = vpx + stX[i] / z2 * S, y2 = vpy + stY[i] / z2 * S;
          ctx.strokeStyle = i % 7 ? "#fff" : "#ff7a64"; ctx.lineWidth = s;
          ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x, y); ctx.stroke();
        } else {
          ctx.fillStyle = i % 7 ? "#fff" : "#ff7a64";
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
      ctx.globalCompositeOperation = "source-over";

      // flight path toward the next station
      ctx.globalAlpha = .22; ctx.strokeStyle = "#ff6a55"; ctx.lineWidth = 1; ctx.setLineDash([3, 8]);
      ctx.beginPath(); ctx.moveTo(AX, AY); ctx.lineTo(vpx, vpy); ctx.stroke();
      ctx.setLineDash([]);

      // rocket in orbit around the parked station
      theta += dt * (.5 + boost * 2.4);
      const ex = Math.cos(theta), ez = Math.sin(theta), orb = 1.62 * R0;
      const rx = AX + ex * orb, ry = AY + ez * orb * .3 - boost * R0 * .12;
      // orbit plane is tilted toward the viewer (sin = .3); the hull points along the orbit tangent
      const sp3 = .3, cp3 = Math.sqrt(1 - sp3 * sp3), view = ([x, y, z]) => [x, y * cp3 + z * sp3, -y * sp3 + z * cp3];
      const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const Yv = norm(view([-ez, -.1 - boost * .45, ex])), Nv = view([0, -1, 0]);
      const X0 = norm(cross(Yv, Nv)), Z0 = cross(X0, Yv), roll = time * 1.1, cr = Math.cos(roll), sr = Math.sin(roll);
      const Xv = [X0[0] * cr + Z0[0] * sr, X0[1] * cr + Z0[1] * sr, X0[2] * cr + Z0[2] * sr];
      const Zv = [Z0[0] * cr - X0[0] * sr, Z0[1] * cr - X0[1] * sr, Z0[2] * cr - X0[2] * sr];
      const RS = clamp(R0 * .6, 44, 92) * (1 + .12 * ez);
      const bx = -Yv[0], by = -Yv[1];                            // exhaust direction on screen
      const nx = rx + bx * RS * .62, ny = ry + by * RS * .62;
      if (!reduce && dt) {
        for (let k = 0, m = 2 + Math.round(boost * 6); k < m; k++) {
          const sp = (70 + Math.random() * 50) * (1 + boost * 1.5);
          sparks.push({ x: nx + (Math.random() - .5) * 4, y: ny + (Math.random() - .5) * 4, vx: bx * sp + (Math.random() - .5) * 20, vy: by * sp + (Math.random() - .5) * 20,
            life: 0, max: .32 + Math.random() * .3, size: 6 + Math.random() * 6 + boost * 6 });
        }
        for (let k = sparks.length - 1; k >= 0; k--) {
          const p = sparks[k];
          p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.life >= p.max) sparks.splice(k, 1);
        }
      }
      const rk = { x: rx, y: ry, z: ez, X: Xv, Y: Yv, Z: Zv, S: RS, nx, ny, boost };

      // worlds, far to near
      const vis = [];
      for (let i = 0; i < n; i++) { const rel = i - camZ; if (rel > -.55 && rel < 2.6) vis.push([i, rel]); }
      vis.sort((a, b) => b[1] - a[1]);
      let focus = -1, best = .35;
      for (const [i, rel] of vis) if (Math.abs(rel) < best) { best = Math.abs(rel); focus = i; }
      for (const [i, rel] of vis) {
        const w = worlds[i];
        w.yaw += dt * w.spin;
        const f = .9 / (.9 + rel), cx = vpx + (AX - vpx) * f, cy = vpy + (AY - vpy) * f, R = R0 * f;
        const alpha = rel >= 0 ? clamp(1 - (rel - .15) / 2.3, 0, 1) : clamp(1 + rel / .5, 0, 1);
        if (alpha <= .01) continue;
        drawWorld(w, cx, cy, R, alpha, i === focus ? rk : null);
        if (i === focus) brackets(cx, cy, R, i, lock * alpha);
      }
      if (focus < 0) drawRocket(rk);
      lock += ((focus >= 0 && Math.abs(target - camZ) < .25 ? 1 : 0) - lock) * Math.min(1, dt * 4 || 1);
      ctx.globalAlpha = 1;
    }

    function frame(now) {
      if (!running) return;
      requestAnimationFrame(frame);
      const dt = Math.min(.05, (now - last) / 1000);
      last = now; time += dt;
      const prev = camZ;
      camZ += (target - camZ) * (1 - Math.exp(-dt * 2.6));
      if (Math.abs(target - camZ) < .0005) camZ = target;
      const vel = (camZ - prev) / Math.max(dt, 1e-3);
      smx += (mx - smx) * .06; smy += (my - smy) * .06;
      render(dt, camZ - prev, clamp(Math.abs(vel) * .9, 0, 1));
    }
    const start = () => { if (running || reduce) return; running = true; last = performance.now(); requestAnimationFrame(frame); };
    const stop = () => { running = false; };

    /* ---------- stations, cards, progress ---------- */
    const setStation = idx => {
      if (idx === target && cards[idx].classList.contains("is-active")) return;
      target = idx;
      if (desktop.matches) {
        cards.forEach((c, k) => { c.classList.toggle("is-active", k === idx); c.classList.toggle("is-past", k < idx); });
        scramble($(".hud__big", cards[idx]));
      }
      if (reduce) { camZ = idx; lock = 1; render(0, 0, 0); }
    };

    const onScroll = () => {
      const r = track.getBoundingClientRect(), vh = innerHeight;
      let p, idx = 0;
      if (desktop.matches) {
        p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
        idx = Math.min(n - 1, Math.floor(p * n));
      } else {
        p = clamp((vh * .5 - r.top) / Math.max(1, r.height), 0, 1);
        let best = Infinity;
        cards.forEach((c, k) => { const cr = c.getBoundingClientRect(), d = Math.abs(cr.top + cr.height / 2 - vh * .55); if (cr.top < vh * .85 && d < best) { best = d; idx = k; } });
      }
      if (bar) {
        bar.style.setProperty("--p", p.toFixed(4));
        bar.classList.toggle("is-on", r.top < vh * .5 && r.bottom > vh * .5);
      }
      if (idx !== target) setStation(idx);
    };
    let ticking = false;
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } }, { passive: true });

    // mobile: cards fade in as they scroll over the scene
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting || e.target.classList.contains("is-in")) return;
        e.target.classList.add("is-in");
        if (!desktop.matches) scramble($(".hud__big", e.target));
      }), { rootMargin: "0px 0px -12% 0px" });
      cards.forEach(c => io.observe(c));
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView && !document.hidden) start(); else stop(); }).observe(track);
    } else { inView = true; start(); }
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else if (inView) start(); });

    // gentle cockpit tilt + scene parallax with the pointer
    let tiltQ = false;
    track.addEventListener("pointermove", e => {
      if (!desktop.matches || e.pointerType !== "mouse") return;
      mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2;
      if (tiltQ) return;
      tiltQ = true;
      requestAnimationFrame(() => {
        tiltQ = false;
        for (const el of [term, hud]) { el.style.setProperty("--ty", `${(mx * 3).toFixed(2)}deg`); el.style.setProperty("--tx", `${(-my * 2).toFixed(2)}deg`); }
      });
    });
    track.addEventListener("pointerleave", () => { mx = my = 0; for (const el of [term, hud]) { el.style.setProperty("--ty", "0deg"); el.style.setProperty("--tx", "0deg"); } });

    // terminal prompt types itself the first time the section shows up
    const typed = $("#term-typed");
    if (typed) {
      const text = typed.dataset.text || "";
      const type = () => {
        if (reduce) { typed.textContent = text; return; }
        let i = 0;
        const step = () => { typed.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(step, 38 + Math.random() * 40); };
        step();
      };
      if ("IntersectionObserver" in window) {
        const tio = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tio.disconnect(); setTimeout(type, 250); } }, { threshold: .4 });
        tio.observe(term);
      } else type();
    }

    const relayout = () => {
      layout();
      if (desktop.matches) { cards.forEach((c, k) => { c.classList.toggle("is-active", k === target); c.classList.toggle("is-past", k < target); }); }
      onScroll();
    };
    addEventListener("resize", relayout);
    desktop.addEventListener("change", relayout);
    if (document.fonts) document.fonts.ready.then(relayout);
    if (reduce) lock = 1;
    relayout();
  })();
})();

/* =====================================================================
   HERO TITLE: the real "oo" in Bootcamp fill in and become two planets,
   a rocket hops from the left one to the right one, then they open back
   into letters. Plays as soon as the hero shows, then every few minutes.
   The letters stay real text; the planets are drawn over them at the
   size and place the font actually renders them, measured on the page.
   ===================================================================== */
(() => {
  "use strict";
  const REPEAT = 5 * 60;          // seconds between plays; a play that falls due off screen waits until the title is back in view
  const oo = document.querySelector(".hero__title .oo");
  const text = oo && oo.firstChild;
  const probe = document.createElement("canvas").getContext("2d");
  if (!oo || !text || text.nodeType !== 3 || text.length < 2 || !probe || !("actualBoundingBoxAscent" in probe.measureText("o"))
    || matchMedia("(prefers-reduced-motion: reduce)").matches) return;   // the plain letters stay as they are
  const grad = oo.closest(".grad") || oo.parentElement;

  // The planet artwork is drawn around (57, 50) and (173, 50) with radius 53; layout() maps it onto each measured letter.
  const R0 = 53, C0 = [57, 173], Y0 = 50;
  const DOTS = [5.5, 4.8, 4.1, 3.4, 2.8, 2.2];
  const art = (i, inner) => `<g class="oo__art" data-i="${i}">${inner}</g>`;
  oo.insertAdjacentHTML("beforeend", `<span class="oo__base" aria-hidden="true"></span><svg class="oo__svg" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="oo-text" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9466"/><stop offset=".5" stop-color="#ff4d3a"/><stop offset="1" stop-color="#ff2a2a"/></linearGradient>
      <radialGradient id="oo-p1" cx="34%" cy="30%" r="78%"><stop offset="0" stop-color="#ffd6bf"/><stop offset=".38" stop-color="#ff8a5e"/><stop offset="1" stop-color="#b8200f"/></radialGradient>
      <radialGradient id="oo-p2" cx="34%" cy="30%" r="78%"><stop offset="0" stop-color="#ffc4ac"/><stop offset=".4" stop-color="#ff6646"/><stop offset="1" stop-color="#9c140a"/></radialGradient>
      <clipPath id="oo-c1"><circle cx="57" cy="50" r="53"/></clipPath>
    </defs>
    <!-- flight layer sits behind both planets, so the rocket rises out of the left one and sinks into the right one -->
    <path class="oo__arc"/>
    <g class="oo__trail">${DOTS.map((r, k) => `<circle fill="${["#ffd9b0", "#ffb070", "#ff8a50", "#ff5a3a", "#ff3a2a", "#ff2a2a"][k]}"/>`).join("")}</g>
    <g class="oo__rocket"><g transform="scale(1.05)">
      <path class="oo__flame" d="M-12,-3.2 L-25,0 L-12,3.2 Z" fill="#ffb36b"/>
      <path d="M-6,-5 L-15,-11.5 L-12,-4 Z M-6,5 L-15,11.5 L-12,4 Z" fill="#ff4d3a"/>
      <path d="M18,0 C12,-7.5 -5,-7.5 -12,-5.2 L-12,5.2 C-5,7.5 12,7.5 18,0 Z" fill="#fff"/>
      <circle cx="4" cy="0" r="2.7" fill="#2a0c10"/>
    </g></g>
    <!-- o #1: a banded gas giant -->
    <g class="oo__planet">
      <circle class="oo__fill" fill="url(#oo-text)"/>
      <g class="oo__shade">${art(0, `
        <circle cx="57" cy="50" r="53" fill="url(#oo-p1)"/>
        <g clip-path="url(#oo-c1)">
          <path d="M0,22 Q57,14 114,22 L114,31 Q57,24 0,31 Z" fill="#fff" fill-opacity=".16"/>
          <path d="M0,44 Q57,38 114,44 L114,53 Q57,47 0,53 Z" fill="#7a1206" fill-opacity=".22"/>
          <path d="M0,64 Q57,58 114,64 L114,70 Q57,65 0,70 Z" fill="#fff" fill-opacity=".1"/>
          <path d="M0,80 Q57,75 114,80 L114,88 Q57,83 0,88 Z" fill="#7a1206" fill-opacity=".2"/>
          <ellipse class="oo__storm" cx="40" cy="58" rx="9" ry="5" fill="#8a1608" fill-opacity=".45"/>
        </g>`)}</g>
      <circle class="oo__flash" fill="#fff"/>
    </g>
    <!-- o #2: a ringed planet (back half of the ring, planet, front half) -->
    <g class="oo__planet">
      ${art(1, `<g class="oo__ring"><ellipse cx="173" cy="50" rx="62" ry="13" fill="none" stroke="#ffb48e" stroke-opacity=".55" stroke-width="5"/></g>`)}
      <circle class="oo__fill" fill="url(#oo-text)"/>
      <g class="oo__shade">${art(1, `<circle cx="173" cy="50" r="53" fill="url(#oo-p2)"/>`)}</g>
      ${art(1, `<g class="oo__ring" fill="none"><path d="M111,50 A62,13 0 0 0 235,50" stroke="#ffd2b8" stroke-width="5"/><path d="M119,50 A54,9.5 0 0 0 227,50" stroke="#7a1008" stroke-opacity=".45" stroke-width="1.6"/></g>`)}
      <circle class="oo__flash" fill="#fff"/>
    </g>
    <circle class="oo__ripple"/>
  </svg>`);

  const base = oo.querySelector(".oo__base"), svg = oo.querySelector(".oo__svg");
  const qa = s => [...svg.querySelectorAll(s)];
  const fills = qa(".oo__fill"), shades = qa(".oo__shade"), rings = qa(".oo__ring"), planets = qa(".oo__planet"), flashes = qa(".oo__flash");
  const arc = svg.querySelector(".oo__arc"), rocket = svg.querySelector(".oo__rocket"), flame = svg.querySelector(".oo__flame");
  const dots = qa(".oo__trail circle"), ripple = svg.querySelector(".oo__ripple"), storm = svg.querySelector(".oo__storm");
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const out3 = t => 1 - (1 - t) ** 3, in2 = t => t * t, bump = t => Math.sin(Math.PI * t);
  const inOut = t => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  const around = ([x, y], k, extra = "") => `${extra} translate(${x} ${y}) scale(${k.toFixed(4)}) translate(${-x} ${-y})`;
  const op = (el, v) => { el.style.opacity = v.toFixed(3); };

  /* measure the two rendered "o"s: centre and radius of each letter's ink, in px from the .oo box */
  let G = null, L = 1;
  const layout = () => {
    const cs = getComputedStyle(oo);
    probe.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = probe.measureText("o");
    const box = oo.getBoundingClientRect(), g = grad.getBoundingClientRect();
    if (!box.width || !m.actualBoundingBoxAscent) return;
    const baseline = base.getBoundingClientRect().bottom - box.top;   // a zero-size inline-block sits on the baseline
    const range = document.createRange();
    const xs = [0, 1].map(i => {
      range.setStart(text, i); range.setEnd(text, i + 1);
      return range.getBoundingClientRect().left - box.left + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
    });
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const R = Math.max(w, h) / 2 + 1, cy = baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, k = R / R0;
    G = { c: xs.map(x => [x, cy]), R, k };
    const x0 = xs[0] - 2 * R, y0 = cy - 2.6 * R, W = xs[1] - xs[0] + 4 * R, H = 4.4 * R;   // room for the arc, the ring and the ripple
    Object.assign(svg.style, { left: `${x0}px`, top: `${y0}px`, width: `${W}px`, height: `${H}px` });
    svg.setAttribute("viewBox", `${x0} ${y0} ${W} ${H}`);
    const lg = svg.querySelector("#oo-text");
    lg.setAttribute("x1", (g.left - box.left).toFixed(1)); lg.setAttribute("x2", (g.right - box.left).toFixed(1));
    qa(".oo__art").forEach(a => { const i = +a.dataset.i; a.setAttribute("transform", `translate(${xs[i]} ${cy}) scale(${k}) translate(${-C0[i]} ${-Y0})`); });
    [...fills, ...flashes].forEach((c, j) => { c.setAttribute("cx", xs[j % 2]); c.setAttribute("cy", cy); });
    flashes.forEach(f => f.setAttribute("r", R));
    ripple.setAttribute("cx", xs[1]); ripple.setAttribute("cy", cy); ripple.style.strokeWidth = 3 * k;
    dots.forEach((d, j) => d.setAttribute("r", DOTS[j] * k));
    const d = xs[1] - xs[0];
    arc.setAttribute("d", `M${xs[0]},${cy} C${xs[0] + .2 * d},${cy - 2.1 * R} ${xs[1] - .2 * d},${cy - 2.1 * R} ${xs[1]},${cy}`);
    arc.style.strokeWidth = 2 * k;
    L = arc.getTotalLength(); arc.style.strokeDasharray = L;
  };
  const at = p => arc.getPointAtLength(clamp(p, 0, 1) * L);

  /* one play, as a pure function of t (seconds):
     0.6 letters fill in · 1.1 shading in · 1.7 ring in · 2.7 launch · 4.0 landing · 5.3 ring out · 5.5 shading out · 5.9 letters open · 6.8 done */
  const H = 2.7, F = 1.3, END = 6.8;
  const render = t => {
    if (!G) return;
    const u = t - H, land = seg(u, F, F + .6);
    fills.forEach((f, i) => {
      const k = in2(seg(t, .6 + i * .15, 1.2 + i * .15)) * (1 - out3(seg(t, 5.9 + i * .15, 6.5 + i * .15)));
      f.setAttribute("r", (G.R * k).toFixed(2)); op(f, k > 0 ? 1 : 0);
    });
    planets.forEach((pl, i) => {
      op(shades[i], seg(t, 1.1 + i * .15, 1.8 + i * .15) * (1 - seg(t, 5.5 + i * .15, 6.1 + i * .15)));
      const k = 1 + .07 * bump(seg(t, 1.1 + i * .15, 1.8 + i * .15)) + .05 * bump(seg(t, 5.9 + i * .15, 6.5 + i * .15))
        + (i ? .05 * bump(seg(u, F, F + .35)) : 0);
      pl.setAttribute("transform", around(G.c[i], k));
    });
    const r = out3(seg(t, 1.7, 2.4)) * (1 - in2(seg(t, 5.3, 5.8)));
    rings.forEach(g => { op(g, r); g.setAttribute("transform", around([C0[1], Y0], .55 + .45 * r, "rotate(-22 173 50)")); });

    // rocket: rises out of the left planet, low arc, sinks into the right one
    const flying = u > 0 && u < F, p = inOut(seg(u, 0, F));
    const a = at(p), b = at(Math.min(1, p + .005)), b0 = at(Math.max(0, p - .005));
    const ang = Math.atan2(p < .995 ? b.y - a.y : a.y - b0.y, p < .995 ? b.x - a.x : a.x - b0.x) * 180 / Math.PI;
    op(rocket, flying ? 1 : 0);
    rocket.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${G.k.toFixed(4)})`);
    flame.setAttribute("transform", `scale(${(1 + .25 * Math.sin(u * 60)).toFixed(2)} 1)`);
    dots.forEach((d, k) => {
      const lag = (k + 1) * .04, pk = inOut(seg(u - lag, 0, F)), q = at(pk);
      d.setAttribute("cx", q.x.toFixed(1)); d.setAttribute("cy", q.y.toFixed(1));
      op(d, u > lag && pk < 1 ? .85 * (1 - k / dots.length) : 0);
    });
    arc.style.strokeDashoffset = (L * (1 - p)).toFixed(1);
    op(arc, u <= 0 ? 0 : u < F ? .3 : .3 * (1 - seg(u, F, F + .9)));
    op(flashes[0], u > 0 && u < .45 ? .22 * (1 - seg(u, 0, .45)) : 0);
    op(flashes[1], u >= F ? .28 * (1 - seg(u, F, F + .5)) : 0);
    op(ripple, u >= F ? .55 * (1 - land) : 0);
    ripple.setAttribute("r", (G.R * (1 + .53 * out3(land))).toFixed(1));
    storm.setAttribute("cx", (20 + (t * 9) % 80).toFixed(1));
  };

  /* scheduling: play now, then every REPEAT seconds; pause while off screen or in a background tab */
  let ready = false, playing = false, onScreen = false, elapsed = 0, last = 0, raf = 0, timer = 0, nextDue = 0;
  const visible = () => onScreen && !document.hidden;
  const frame = () => {
    const now = performance.now();
    elapsed += Math.min(.1, (now - last) / 1000); last = now;
    if (elapsed >= END) { render(END); playing = false; raf = 0; schedule(); return; }
    render(elapsed);
    raf = requestAnimationFrame(frame);
  };
  const resume = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const pause = () => { cancelAnimationFrame(raf); raf = 0; };
  const tryPlay = () => {
    if (!ready || !visible()) return;
    if (playing) resume();
    else if (performance.now() >= nextDue) { layout(); playing = true; elapsed = 0; resume(); }
  };
  const schedule = () => { nextDue = performance.now() + REPEAT * 1000; clearTimeout(timer); timer = setTimeout(tryPlay, REPEAT * 1000 + 50); };
  // re-measure when the web font arrives or the layout changes
  let relayoutTimer = 0;
  const relayout = () => { clearTimeout(relayoutTimer); relayoutTimer = setTimeout(() => { layout(); render(playing ? elapsed : END); }, 120); };
  addEventListener("resize", relayout);
  if (document.fonts) { document.fonts.ready.then(relayout); document.fonts.addEventListener("loadingdone", relayout); }
  layout(); render(END);
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen ? tryPlay() : pause(); }).observe(oo);
  else onScreen = true;
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : tryPlay()));
  // first play once the preloader has lifted and the hero has faded in
  const go = () => setTimeout(() => { ready = true; tryPlay(); }, 450);
  if (document.body.classList.contains("is-ready")) go();
  else new MutationObserver((_, mo) => { if (document.body.classList.contains("is-ready")) { mo.disconnect(); go(); } }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
})();
