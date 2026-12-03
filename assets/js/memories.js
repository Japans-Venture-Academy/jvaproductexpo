/* JVA Startup Bootcamp: "memories" photo stars.
   Any <canvas data-memories> becomes a field of small photos floating among stars.
   At rest the photos show; while the page scrolls they shrink into points, streak like
   stars and fly past; when scrolling stops they open back into photos one by one.
   Photos never sit on top of an element marked [data-memories-keepout] (the copy). */
(() => {
  "use strict";

  /* ===================== EDIT ME ===================== */
  // Same ids as main.js: "fall24-135" is assets/img/photos/fall24/fall24-135-thumb.webp
  const PHOTOS = [
    "fall24-002", "fall24-014", "fall24-020", "fall24-028", "fall24-035", "fall24-036", "fall24-066", "fall24-069",
    "fall24-077", "fall24-123", "fall24-127", "fall24-146", "fall24-148", "fall24-153", "fall24-165", "fall24-181",
    "fall25-003", "fall25-007", "fall25-011", "fall25-012", "fall25-015", "fall25-020", "fall25-028", "fall25-029",
    "fall25-031", "fall25-033", "fall25-036", "fall25-056", "fall25-060", "fall25-068", "fall25-071", "fall25-082",
    "fall25-086", "fall25-123", "fall25-139", "fall25-159", "fall25-166", "fall25-189"
  ];
  // Caption shown on hover. Fall 2025 photos 1–20 are a bootcamp session (Dec 2), 167+ the Venture Café night (Dec 18).
  const caption = id => {
    const [album, n] = id.split("-"), k = +n;
    if (album === "fall24") return "Fall 2024 · Product Expo";
    if (k <= 20) return "Fall 2025 · Bootcamp session";
    if (k >= 167) return "Fall 2025 · Venture Café";
    return "Fall 2025 · Product Expo";
  };
  /* =================================================== */

  const canvases = document.querySelectorAll("canvas[data-memories]");
  if (!canvases.length) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const url = id => `assets/img/photos/${id.split("-")[0]}/${id}-thumb.webp`;

  // one shared measure of how fast the page is scrolling
  let lastY = scrollY, moved = 0;
  addEventListener("scroll", () => { moved += Math.abs(scrollY - lastY); lastY = scrollY; }, { passive: true });

  const glow = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,70,45,.5)"); r.addColorStop(1, "rgba(255,40,20,0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    return c;
  })();

  canvases.forEach(canvas => {
    const host = canvas.parentElement, ctx = canvas.getContext("2d");
    const keepEls = [...host.querySelectorAll("[data-memories-keepout]")];
    const cap = document.createElement("div");
    cap.className = "memories__cap"; cap.hidden = true; cap.setAttribute("aria-hidden", "true");
    host.appendChild(cap);

    const small = matchMedia("(max-width: 760px)").matches;
    const ids = small ? PHOTOS.filter((_, i) => i % 2 === 0) : PHOTOS;
    const NS = small ? 160 : 260;
    const sx = new Float32Array(NS), sy = new Float32Array(NS), sz = new Float32Array(NS);
    const seedStar = i => { sx[i] = (Math.random() - .5) * 3.4; sy[i] = (Math.random() - .5) * 2.4; };
    for (let i = 0; i < NS; i++) { seedStar(i); sz[i] = .05 + Math.random() * 3; }

    const photos = ids.map(id => {
      const img = new Image(); img.decoding = "async"; img.src = url(id);
      img.addEventListener("load", () => { if (!running) draw(0, false); }, { once: true });
      return { id, img, cap: caption(id), x: 0, y: 0, z: 0, b: 1, delay: Math.random() * .55, hover: 0, hx: 0, hy: 0, hs: 0 };
    });
    let W = 0, H = 0, dpr = 1, S = 1, vpx = 0, vpy = 0, keep = [];
    let mx = 0, my = 0, smx = 0, smy = 0, boost = 0, speed = 0, rest = 5, flying = false, hovered = null;
    let running = false, inView = false, last = 0;

    const layout = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.75);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      S = Math.min(W, H) * (small ? .42 : .36); vpx = W * .5; vpy = H * .5;
      const cr = canvas.getBoundingClientRect();
      keep = keepEls.map(el => {
        const r = el.getBoundingClientRect();
        return [r.left - cr.left - 24, r.top - cr.top - 24, r.right - cr.left + 24, r.bottom - cr.top + 24];
      });
    };
    const blocked = (x, y, s) => keep.some(([l, t, r, b]) => x + s / 2 > l && x - s / 2 < r && y + s / 2 > t && y - s / 2 < b);
    const sizeAt = z => clamp(70 / z, 22, 104) * (small ? .85 : 1);

    // Each photo is placed by picking a spot on screen (a jittered grid cell), clear of the
    // copy, the nav bar and the other photos, then working out where in 3D that spot is.
    // A photo that flew past comes back from the middle distance, still a star, ready to
    // open when the scrolling stops.
    const cols = small ? 3 : 8, rows = Math.ceil(ids.length / cols), TOP = 76;
    const restAt = q => [vpx + q.x / q.z * S, vpy + q.y / q.z * S, sizeAt(q.z)];
    const seedPhoto = (p, i, back) => {
      let spare = null;
      for (let k = 0; k < 24; k++) {
        const gx = k < 6 ? i % cols : Math.floor(Math.random() * cols);
        const gy = k < 6 ? Math.floor(i / cols) % rows : Math.floor(Math.random() * rows);
        const x = (gx + .12 + Math.random() * .76) / cols * W, y = (gy + .12 + Math.random() * .76) / rows * H;
        const z = back ? 1.3 + Math.random() * 1.2 : .8 + Math.random() * 1.9, s = sizeAt(z);
        if (x < s / 2 + 4 || x > W - s / 2 - 4 || y < TOP + s / 2 || y > H - s / 2 - 4 || blocked(x, y, s)) continue;
        const spot = { x: (x - vpx) * z / S, y: (y - vpy) * z / S, z };
        const clash = photos.some(q => {
          if (q === p || !q.z) return false;
          const [qx, qy, qs] = restAt(q);
          return Math.abs(qx - x) < (qs + s) / 2 + 8 && Math.abs(qy - y) < (qs + s) / 2 + 8;
        });
        if (!clash) { Object.assign(p, spot); return; }
        spare = spare || spot;
      }
      Object.assign(p, spare || { x: (Math.random() - .5) * 4, y: (Math.random() - .5) * 3, z: 2.6 });
    };

    // when a flight ends, any photo left off screen, behind the copy or on top of another
    // one (it is still a star at that moment) moves to a free spot before it opens
    const settle = () => {
      const done = [];
      photos.forEach((p, i) => {
        const [x, y, s] = restAt(p);
        const ok = x > s / 2 + 4 && x < W - s / 2 - 4 && y > TOP + s / 2 && y < H - s / 2 - 4 && !blocked(x, y, s) &&
          !done.some(q => { const [qx, qy, qs] = restAt(q); return Math.abs(qx - x) < (qs + s) / 2 + 8 && Math.abs(qy - y) < (qs + s) / 2 + 8; });
        if (!ok) { p.b = 0; seedPhoto(p, i, false); }
        done.push(p);
      });
    };

    function draw(dt, live) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      smx += (mx - smx) * .06; smy += (my - smy) * .06;
      const VX = vpx - smx * 30, VY = vpy - smy * 20;
      const dz = live ? dt * (.02 + boost * 1.5) : 0, streak = boost > .04;

      ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      for (let i = 0; i < NS; i++) {
        sz[i] -= dz * 1.2;
        if (sz[i] < .05) { sz[i] += 3; seedStar(i); }
        const z = sz[i], x = VX + sx[i] / z * S, y = VY + sy[i] / z * S;
        if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
        const s = clamp(1.5 / z, .6, 2.6), col = i % 7 ? "#fff" : "#ff7a64";
        ctx.globalAlpha = clamp((3 - z) / 2.4, 0, 1) * .85;
        if (streak) {
          const z2 = z + boost * .55;
          ctx.strokeStyle = col; ctx.lineWidth = s;
          ctx.beginPath(); ctx.moveTo(VX + sx[i] / z2 * S, VY + sy[i] / z2 * S); ctx.lineTo(x, y); ctx.stroke();
        } else { ctx.fillStyle = col; ctx.fillRect(x - s / 2, y - s / 2, s, s); }
      }

      const order = photos.slice().sort((a, b) => b.z - a.z);           // far to near
      for (const p of order) {
        p.z -= dz;
        if (p.z < .3) { p.b = 0; seedPhoto(p, photos.indexOf(p), true); }
        const x = VX + p.x / p.z * S, y = VY + p.y / p.z * S, full = sizeAt(p.z);
        const hidden = blocked(x, y, full);
        if (live) {
          const target = !flying && !hidden && rest > .15 + p.delay ? 1 : 0;
          p.b += (target - p.b) * (1 - Math.exp(-dt * (target > p.b ? 3.4 : 10)));
          p.hover += ((p === hovered && p.b > .6 ? 1 : 0) - p.hover) * (1 - Math.exp(-dt * 10));
        } else if (hidden) p.b = 0;
        p.hs = 0;
        if (x < -80 || y < -80 || x > W + 80 || y > H + 80) continue;
        const eb = easeOut(clamp(p.b, 0, 1)), depth = clamp((3.2 - p.z) / 2.2, .3, 1);
        if (eb < .14) {                                                  // a star while flying
          const s = clamp(2.2 / p.z, 1, 3.4);
          ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = depth;
          if (streak) {
            const z2 = p.z + boost * .55;
            ctx.strokeStyle = "#ffd2c4"; ctx.lineWidth = s;
            ctx.beginPath(); ctx.moveTo(VX + p.x / z2 * S, VY + p.y / z2 * S); ctx.lineTo(x, y); ctx.stroke();
          } else { ctx.fillStyle = "#ffd2c4"; ctx.fillRect(x - s / 2, y - s / 2, s, s); }
          continue;
        }
        const size = (2.4 + (full - 2.4) * eb) * (1 + .75 * p.hover), r = Math.max(3, size * .14);
        p.hx = x; p.hy = y; p.hs = size;
        ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = depth * eb * .5;
        ctx.drawImage(glow, x - size, y - size, size * 2, size * 2);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = Math.min(1, depth * Math.min(1, eb * 1.3) + p.hover);
        if (p.img.complete && p.img.naturalWidth) {
          const iw = p.img.naturalWidth, ih = p.img.naturalHeight, side = Math.min(iw, ih);
          ctx.save(); ctx.beginPath(); ctx.roundRect(x - size / 2, y - size / 2, size, size, r); ctx.clip();
          ctx.drawImage(p.img, (iw - side) / 2, (ih - side) * .42, side, side, x - size / 2, y - size / 2, size, size);
          ctx.restore();
          ctx.strokeStyle = p.hover > .3 ? "rgba(255,110,90,.9)" : "rgba(255,255,255,.3)"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.roundRect(x - size / 2 + .5, y - size / 2 + .5, size - 1, size - 1, r); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";

      if (hovered && hovered.hs > 0 && hovered.hover > .3) {
        cap.hidden = false; cap.textContent = hovered.cap;
        cap.style.left = clamp(hovered.hx, 90, W - 90) + "px";
        cap.style.top = (hovered.hy - hovered.hs / 2) + "px";
      } else cap.hidden = true;
    }

    function frame(now) {
      if (!running) return;
      requestAnimationFrame(frame);
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      speed += (moved / Math.max(dt, .001) - speed) * (1 - Math.exp(-dt * 6)); moved = 0;
      const target = speed > 110 ? clamp(speed / 1800, 0, 1) : 0;
      boost += (target - boost) * (1 - Math.exp(-dt * 5));
      const was = flying;
      flying = boost > .08;
      if (was && !flying) settle();
      rest = flying ? 0 : rest + dt;
      draw(dt, true);
    }
    const start = () => { if (running || reduce || !inView || document.hidden) return; running = true; last = 0; requestAnimationFrame(frame); };
    const stop = () => { running = false; };

    canvas.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
      mx = px / r.width - .5; my = py / r.height - .5;
      let best = null;
      for (const p of photos) {
        if (p.b < .6 || !p.hs) continue;
        if (Math.abs(px - p.hx) < p.hs / 2 && Math.abs(py - p.hy) < p.hs / 2 && (!best || p.z < best.z)) best = p;
      }
      hovered = best;
    });
    canvas.addEventListener("pointerleave", () => { hovered = null; mx = my = 0; });

    layout(); photos.forEach((p, i) => seedPhoto(p, i, false)); draw(0, false);
    let t;
    addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { layout(); if (!running) draw(0, false); }, 120); });
    if ("fonts" in document) document.fonts.ready.then(() => { layout(); if (!running) draw(0, false); });
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) start(); else stop(); }).observe(host);
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else start(); });
  });
})();
