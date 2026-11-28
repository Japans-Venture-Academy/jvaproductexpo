/* JVA Startup Product Expo 2026: home-page effects
   1. hero title code sweep (runs on load, then every so often)
   2. about "flight": canvas scene of point-cloud worlds, a rocket in orbit,
      warp stars between stations, holo cards and a bottom progress bar */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 1024px)");
  const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&@*+=?!<>{}[]/";
  const RAIN = "01アイウエオカキクケコサシスセソタチツテト<>/#$%&*+=JVA";
  const pick = s => s[(Math.random() * s.length) | 0];
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const whenReady = fn => { const go = () => (document.body.classList.contains("is-ready") ? fn() : setTimeout(go, 120)); go(); };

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
     1. HERO TITLE: a band of live code sweeps across "Product Expo."
     ===================================================================== */
  (function titleSweep() {
    const wrap = $("#title-fx");
    if (!wrap || reduce) return;
    const title = $(".hero__title", wrap), cv = $(".title-fx__cv", wrap), ctx = cv.getContext("2d");
    wrap.style.position = "relative";
    Object.assign(cv.style, { position: "absolute", pointerEvents: "none", zIndex: 2 });
    let running = false, lastRun = 0, heroOn = true;

    // rasterise the title once per run and sample it into a grid of cells
    const measure = () => {
      const tr = title.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
      const cs = getComputedStyle(title), fs = parseFloat(cs.fontSize);
      const pad = Math.round(fs * .3), W = Math.ceil(tr.width + pad * 2), H = Math.ceil(tr.height + pad * 2);
      const off = document.createElement("canvas");
      off.width = W; off.height = H;
      const m = off.getContext("2d", { willReadFrequently: true });
      m.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
      const range = document.createRange(), walk = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
      for (let node; (node = walk.nextNode());) {
        m.fillStyle = node.parentElement.closest(".grad, .dot") ? "#0f0" : "#f00";
        for (let i = 0; i < node.length; i++) {
          const ch = node.data[i];
          if (!ch.trim()) continue;
          range.setStart(node, i); range.setEnd(node, i + 1);
          const r = range.getBoundingClientRect();
          if (!r.width) continue;
          const mt = m.measureText(ch), asc = mt.fontBoundingBoxAscent || fs * .8, desc = mt.fontBoundingBoxDescent || fs * .2;
          m.fillText(ch, r.left - tr.left + pad, r.top - tr.top + pad + (r.height - asc - desc) / 2 + asc);
        }
      }
      const cell = Math.max(7, Math.round(fs / 10)), cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      const px = m.getImageData(0, 0, W, H).data, kind = new Uint8Array(cols * rows);
      const at = (x, y) => { const i = ((Math.min(H - 1, y | 0)) * W + Math.min(W - 1, x | 0)) * 4; return px[i] > 120 ? 1 : px[i + 1] > 120 ? 2 : 0; };
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = c * cell, y = r * cell, q = cell / 4;
        let a = 0, b = 0;
        for (const v of [at(x + q, y + q), at(x + 3 * q, y + q), at(x + q, y + 3 * q), at(x + 3 * q, y + 3 * q), at(x + 2 * q, y + 2 * q)]) { if (v === 1) a++; else if (v === 2) b++; }
        if (a + b >= 2) kind[r * cols + c] = a >= b ? 1 : 2;
      }
      return { tr, wr, pad, W, H, cell, cols, rows, kind };
    };

    const run = () => {
      if (running || document.hidden || !heroOn) return;
      running = true; lastRun = performance.now();
      const g = measure(), { W, H, pad, cell, cols, rows, kind } = g, N = cols * rows;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.ceil(W * dpr); cv.height = Math.ceil(H * dpr);
      Object.assign(cv.style, { width: `${W}px`, height: `${H}px`, left: `${g.tr.left - g.wr.left - pad}px`, top: `${g.tr.top - g.wr.top - pad}px` });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const ch = Array.from({ length: N }, (_, i) => pick(kind[i] ? GLYPHS : RAIN));
      const hot = new Uint8Array(N), rain = new Uint8Array(N);
      const K = (r, c) => (r >= 0 && c >= 0 && r < rows && c < cols ? kind[r * cols + c] : 0);
      const band = Math.max(W * .3, cell * 12), dur = 3000, t0 = performance.now();
      const mono = `700 ${Math.round(cell * .92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      let lastSwap = 0;
      title.classList.add("is-fx");

      const frame = now => {
        const t = clamp((now - t0) / dur, 0, 1), e = t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        const head = -cell * 2 + (W + band + cell * 4) * e, tail = head - band;
        const a = `${(tail - pad).toFixed(1)}px`, b = `${(head - pad).toFixed(1)}px`;
        title.style.webkitMaskImage = title.style.maskImage = `linear-gradient(90deg, #000 ${a}, transparent ${a}, transparent ${b}, #000 ${b})`;
        if (now - lastSwap > 70) {
          lastSwap = now;
          for (let i = 0; i < N; i++) {
            if (Math.random() < .3) ch[i] = pick(kind[i] ? GLYPHS : RAIN);
            hot[i] = kind[i] && Math.random() < .05 ? 1 : 0;
            rain[i] = !kind[i] && Math.random() < .07 ? 1 : 0;
          }
        }
        ctx.clearRect(0, 0, W, H);
        ctx.font = mono; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const c0 = Math.max(0, Math.floor(tail / cell)), c1 = Math.min(cols - 1, Math.floor(head / cell));
        // back layer: 3D extrusion behind the letters + falling code
        for (let c = c0; c <= c1; c++) for (let r = 0; r < rows; r++) {
          const i = r * cols + c;
          if (kind[i]) continue;
          const x = c * cell + cell / 2, y = r * cell + cell / 2;
          if (K(r - 1, c - 1)) { ctx.fillStyle = "rgba(233,29,29,.75)"; ctx.fillText(":", x, y); }
          else if (K(r - 2, c - 2)) { ctx.fillStyle = "rgba(150,16,24,.65)"; ctx.fillText(".", x, y); }
          else if (rain[i]) { ctx.fillStyle = "rgba(255,110,90,.4)"; ctx.fillText(ch[i], x, y); }
        }
        // letter cells
        for (let c = c0; c <= c1; c++) for (let r = 0; r < rows; r++) {
          const i = r * cols + c, k = kind[i];
          if (!k) continue;
          const x = c * cell, y = r * cell, edge = !K(r - 1, c) || !K(r, c - 1);
          let bg, fg;
          if (head - x < cell * 1.6) { bg = "#ffffff"; fg = "#ff1a1a"; }
          else if (hot[i]) { bg = k === 1 ? "#ff1a1a" : "#ffffff"; fg = k === 1 ? "#ffffff" : "#e91d1d"; }
          else if (k === 1) { bg = edge ? "#ffffff" : "#efe8e9"; fg = edge ? "#e91d1d" : "#3a0b0b"; }
          else { bg = edge ? "#ff9a80" : "#ff4632"; fg = edge ? "#8a0d0d" : "#4a0606"; }
          ctx.fillStyle = bg; ctx.fillRect(x + .5, y + .5, cell - 1, cell - 1);
          ctx.fillStyle = fg; ctx.fillText(ch[i], x + cell / 2, y + cell / 2 + .5);
        }
        // scan head
        const gr = ctx.createLinearGradient(head - cell * 4, 0, head, 0);
        gr.addColorStop(0, "rgba(255,40,30,0)"); gr.addColorStop(1, "rgba(255,90,70,.5)");
        ctx.fillStyle = gr; ctx.fillRect(head - cell * 4, cell, cell * 4, H - cell * 2);
        ctx.fillStyle = "#fff"; ctx.fillRect(head, cell * .5, 2, H - cell);

        if (t < 1) requestAnimationFrame(frame);
        else { ctx.clearRect(0, 0, W, H); title.style.webkitMaskImage = title.style.maskImage = ""; title.classList.remove("is-fx"); running = false; }
      };
      requestAnimationFrame(frame);
    };

    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; }).observe(title);
    const later = () => setTimeout(() => { run(); later(); }, 13000 + Math.random() * 7000);
    whenReady(() => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => { run(); later(); }, 650)));
    wrap.addEventListener("pointerenter", () => { if (performance.now() - lastRun > 5000) run(); });
  })();

  /* =====================================================================
     2. ABOUT FLIGHT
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
    const ROCKET = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 150"><defs><linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#b9b9c4"/><stop offset=".38" stop-color="#fff"/><stop offset="1" stop-color="#9d9daa"/></linearGradient><linearGradient id="r" x1="0" x2="1"><stop offset="0" stop-color="#a3120a"/><stop offset=".42" stop-color="#ff3b2b"/><stop offset="1" stop-color="#8c0b0b"/></linearGradient></defs><path d="M18 90 4 118v14l16-12z" fill="url(#r)"/><path d="M46 90 60 118v14l-16-12z" fill="url(#r)"/><path d="M32 2c18 20 18 58 16 118H16C14 60 14 22 32 2z" fill="url(#b)"/><path d="M32 2c10 10 14 22 15 32H17c1-10 5-22 15-32z" fill="url(#r)"/><circle cx="32" cy="55" r="9" fill="#0b0b1a" stroke="#d6d6de" stroke-width="3"/><circle cx="29" cy="52" r="3" fill="#e91d1d"/><path d="M23 76h18v4H23zM23 85h18v4H23z" fill="#e91d1d"/><path d="M30 96h4v22h-4z" fill="#8c0b0b"/><path d="M20 120h24l-4 10H24z" fill="#3a3a44"/></svg>';
    const rocketImg = new Image();
    rocketImg.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(ROCKET)}`;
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
    const drawRocket = rk => {
      ctx.globalCompositeOperation = "lighter";
      for (const p of sparks) {
        const k = p.life / p.max, img = k < .35 ? SP_HOT : SP_FIRE, s = p.size * (.6 + k * 1.4);
        ctx.globalAlpha = (1 - k) * .9;
        ctx.drawImage(img, p.x - s / 2, p.y - s / 2, s, s);
      }
      const g = 26 + rk.boost * 18;
      ctx.globalAlpha = .85;
      ctx.drawImage(SP_GLOW, rk.nx - g, rk.ny - g, g * 2, g * 2);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      if (rocketImg.complete && rocketImg.naturalWidth) {
        ctx.save();
        ctx.translate(rk.x, rk.y); ctx.rotate(rk.rot);
        ctx.drawImage(rocketImg, -rk.w / 2, -rk.h / 2, rk.w, rk.h);
        ctx.restore();
      }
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
      const rot = Math.atan2(ex * orb * .3, -ez * orb) + Math.PI / 2;
      const rh = clamp(R0 * .46, 36, 74) * (1 + .12 * ez), rw = rh * 64 / 150;
      const bx = -Math.sin(rot), by = Math.cos(rot);            // unit vector out of the nozzle
      const nx = rx + bx * rh * .4, ny = ry + by * rh * .4;
      if (!reduce && dt) {
        for (let k = 0, m = 2 + Math.round(boost * 6); k < m; k++) {
          const sp = (60 + Math.random() * 50) * (1 + boost * 1.5);
          sparks.push({ x: nx + (Math.random() - .5) * 4, y: ny + (Math.random() - .5) * 4, vx: bx * sp + (Math.random() - .5) * 20, vy: by * sp + (Math.random() - .5) * 20,
            life: 0, max: .32 + Math.random() * .3, size: 6 + Math.random() * 6 + boost * 6 });
        }
        for (let k = sparks.length - 1; k >= 0; k--) {
          const p = sparks[k];
          p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.life >= p.max) sparks.splice(k, 1);
        }
      }
      const rk = { x: rx, y: ry, rot, w: rw, h: rh, z: ez, nx, ny, boost };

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
    rocketImg.onload = () => { if (!running) render(0, 0, 0); };
    if (reduce) lock = 1;
    relayout();
  })();
})();
