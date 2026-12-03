/* JVA Startup Product Expo 2026 — site behaviour */
(() => {
  "use strict";

  /* ===================== EDIT ME ===================== */
  const CONFIG = {
    lumaUrl: "https://luma.com/rqb2cl1r?tk=0NfTob",            // the Register buttons in the HTML link here too
    eventDate: "2026-12-15",                                    // all times below are JST (+09:00)
    eventStart: "2026-12-15T18:45:00+09:00",                   // doors open; the program starts at 19:00
    eventEnd: "2026-12-15T21:00:00+09:00",
    contactEmail: "japansventureacademy@gmail.com",
    sponsorEmail: "partnerships.jva@gmail.com",
    venue: "Sakura Deeptech Shibuya, Shibuya, Tokyo",
    rotatingWords: ["founders", "builders", "investors", "coaches", "students", "dreamers"],
    // after eventEnd, every Register link (Luma) on every page turns into an Apply link to this form
    applyUrl: "https://forms.gle/dP11PFMVkdZBEiECA",
    applyLabel: "Apply for the next cohort",
    applyNavLabel: "Apply for Cohort 09"
  };

  // Calendar timeline, written for guests: only what they see or take part in, not staff tasks.
  // `lane` 0 = main program column, 1 = side column (runs in parallel; add a second entry to `lanes` to use it).
  const CATEGORIES = {
    checkin: { label: "Check-in", color: "#f59e0b" },
    stage: { label: "On stage", color: "#ff1a1a" },
    invest: { label: "Invest", color: "#10b981" },
    network: { label: "Networking & booths", color: "#3b82f6" }
  };
  const TIMELINE = { from: "18:30", to: "21:15", lanes: [[0, 1]] };
  const SCHEDULE = [
    { start: "18:45", end: "19:00", title: "Doors open", desc: "Check in at reception and find a seat.", cat: "checkin" },
    { start: "19:00", end: "19:15", title: "Opening", desc: "Welcome, then a quick intro to JVA, the venue and tonight's startups.", cat: "stage" },
    { start: "19:15", end: "20:00", title: "Startup pitches", desc: "Five teams take the stage: a 3-minute pitch and 5 minutes of Q&A each.", cat: "stage" },
    { start: "20:00", end: "20:10", title: "Invest in startups", desc: "Back the startups you believe in.", cat: "invest" },
    { start: "20:10", end: "20:50", title: "Networking & startup booths", desc: "Meet the founders, investors and guests, and explore the startup booths. Looking for an internship or your next role? Ask at the booths.", cat: "network" },
    { start: "20:50", end: "21:00", title: "Results & closing", desc: "Award results, closing remarks and a group photo.", cat: "stage" }
  ];
  const SCHEDULE_END = { time: "21:00", label: "Event ends · See you at the next launch" };

  // Thank-you marquee. Each entry can be a plain name ("Jane Doe") or
  // { name: "Jane Doe", url: "https://www.linkedin.com/in/...", org: "Acme" }.
  // With a `url`, the name links to that profile in a new tab.
  const MENTORS = [
    { name: "Bibi Ishikawa", url: "https://www.linkedin.com/in/futaba-bibi-ishikawa/", org: "Incubate Fund" },
    { name: "Saurabh Kumar", url: "https://www.linkedin.com/in/saurabh-kumar-iitd/", org: "Adora" },
    { name: "Eric Jung", url: "https://www.linkedin.com/in/erichjung/", org: "Amazon" },
    { name: "Chiho (Nishiguchi) Nelson", url: "https://www.linkedin.com/in/chiho-nishiguchi/", org: "Plug and Play" },
    { name: "Shakhboz (Shaha) Khayrilloev", url: "https://www.linkedin.com/in/shakhboz-khayrilloev/", org: "Logistical" }
  ];
  const LECTURERS = [
    { name: "Yuta Yoshimoto", url: "https://www.linkedin.com/in/yuta-yoshimoto-563428211/", org: "Deloitte" },
    { name: "Ashish Nair", url: "https://www.linkedin.com/in/ashish-nair-18474324/", org: "SoftBank" },
    { name: "Christine Bagarino", url: "https://www.linkedin.com/in/cbagarino/", org: "AI × Social Business" },
    { name: "Nobu Tanaka", url: "https://www.facebook.com/hironobu.tanachu", org: "ex-Toyota" },
    { name: "Jetha Chan", org: "AI&" },
    { name: "Veronica Lee", url: "https://www.linkedin.com/in/ACoAAB1uPgQB2Y3PVZkCMhmCDKZX41HXGPgJKUE" },
    { name: "Ryuta Shibusawa", url: "https://www.linkedin.com/in/ryuta-shibusawa-japan/" },
    { name: "Chio Ishikawa", url: "https://www.linkedin.com/in/chioishikawa-454421166/" },
    { name: "Jonathan Tanemori", url: "https://www.linkedin.com/in/jonathantanemori/" },
    { name: "Ryuto Thai", url: "https://www.linkedin.com/in/ryutothai/", org: "Amazon" }
  ];

  // Judges carousel on the schedule page. Names are hidden until the lineup is announced.
  const JUDGES = [
    { role: "Judge", tags: ["Judging", "Founder"] },
    { role: "Judge", tags: ["Judging", "Investor"] },
    { role: "Judge", tags: ["Judging", "Coach"] }
  ];

  const FAQ = [
    { group: "The Bootcamp", items: [
      ["What is the JVA Startup Bootcamp?", "Japan's Venture Academy's flagship program: three months where student teams go from a blank page to a live demo, with 12 lectures, a dedicated mentor and weekly check-ins. The Product Expo is the cohort's launch night."],
      ["How much time does it take?", "Plan for 5–10 hours a week over the three months, split between lectures, team sessions, coaching with your mentor and work sessions with your team."],
      ["Who can apply?", "University students living in Tokyo who are passionate about building a startup."],
      ["Is there a fee?", "Yes. There is a lecture fee (授業料) of ¥5,000, paid at the start of the program."],
      ["How do I join the next cohort?", { id: "apply", intro: "Applications for the next bootcamp cohort are open. Use the \"Apply for the next cohort\" button in the About section to sign up.",
        steps: [
          ["Online application", "Fill out the application form; it takes 10–15 minutes. You'll get an email confirmation within 24 hours. If you don't hear back within 3 days, email us."],
          ["Interview", "Once you pass the initial screening, we invite you to a 30-minute interview with a personal and an analytical round, to understand your motivation and skill set. It's also your chance to learn more about our mission and learning objectives."],
          ["Results", "We usually decide within 7 days of the final interview. You'll get an email with the decision and how to proceed."]
        ],
        cta: { href: "https://forms.gle/dP11PFMVkdZBEiECA", label: "Start your application" } }]
    ]},
    { group: "The Product Expo", items: [
      ["Who can attend?", "Students curious about building products, startup enthusiasts, founders, investors, and anyone who wants to see the next generation of entrepreneurs."],
      ["Do I need to register?", "Yes. Hit Register at the top of the page to sign up on Luma, so we can plan for the right number of guests."],
      ["What language is the event in?", "The event is hosted in English."],
      ["What time should I arrive?", "Doors open at 18:45 and the program starts at 19:00, with startup pitches from 19:15. Running late? Networking and the startup booths start at 20:10, and results are announced at 20:50."],
      ["Are startups hiring?", "Yes. Visit the startup booths during networking, 20:10 to 20:50, to find an internship or your next role."],
      ["How can my company sponsor or exhibit?", "Email the JVA partnerships team and we'll get back to you with the sponsor options."]
    ]}
  ];

  // Photos live in assets/img/photos/<album>/: "<id>.webp" (1600px) and "<id>-thumb.webp" (640px).
  // An id is "<album>-<number>", e.g. "fall24-135" is assets/img/photos/fall24/fall24-135-thumb.webp.
  // Home hero: the two photo belts around the title (8 or more photos per belt looks best).
  const HERO_BELTS = {
    top: ["fall24-135", "fall25-012", "fall24-146", "fall25-033", "fall24-022", "fall25-162", "fall24-034", "fall25-069", "fall24-164", "fall25-058", "fall24-142"],
    bottom: ["fall25-017", "fall24-148", "fall25-103", "fall24-024", "fall25-161", "fall24-141", "fall25-188", "fall24-031", "fall25-041", "fall24-143", "fall25-010"]
  };
  // Past cohorts page (journey.html), newest first.
  // `photos`: the picks shown on the site; the first 5 make the grid, the first one is the big tile.
  // `parts`: optional [first, last, label] by photo number, shown in the photo viewer (e.g. a bootcamp session).
  // `album` / `albumCount`: the full shared Google Photos album, opened by the "Full album" button.
  // `upcoming: true` marks the season "Now" and shows a Register button instead of photos.
  const SEASONS = [
    { id: "fall26", season: "Fall 2026", title: "Product Expo", date: "Tue, Dec 15, 2026 · Sakura Deeptech Shibuya", upcoming: true },
    { id: "fall25", season: "Fall 2025", title: "Product Expo", date: "Tue, Dec 16, 2025 · CIC Tokyo",
      album: "https://photos.app.goo.gl/nCYZtKvGkVmgqzJe7", albumCount: 192,
      parts: [[1, 20, "Bootcamp session"], [21, 166, "Product Expo"], [167, 192, "Venture Café"]],
      photos: ["fall25-069", "fall25-012", "fall25-017", "fall25-033", "fall25-041", "fall25-006", "fall25-010", "fall25-015", "fall25-040", "fall25-056",
        "fall25-058", "fall25-085", "fall25-103", "fall25-138", "fall25-139", "fall25-159", "fall25-162", "fall25-168", "fall25-178", "fall25-188"] },
    { id: "fall24", season: "Fall 2024", title: "Product Expo", date: "Tue, Dec 10, 2024 · Google Office, Shibuya",
      album: "https://photos.app.goo.gl/5bY4qnBpbMTH6uJW6", albumCount: 191,
      photos: ["fall24-135", "fall24-146", "fall24-148", "fall24-022", "fall24-034", "fall24-008", "fall24-020", "fall24-024", "fall24-031",
        "fall24-036", "fall24-066", "fall24-069", "fall24-077", "fall24-127", "fall24-141", "fall24-143", "fall24-164", "fall24-165"] }
  ];
  /* =================================================== */

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const at = hhmm => `${CONFIG.eventDate}T${hhmm}:00+09:00`;
  const toMin = hhmm => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const stamp = iso => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const gcalUrl = ({ title, start, end, details }) =>
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}` +
    `&dates=${stamp(start)}/${stamp(end)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(CONFIG.venue)}`;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 1024px)");

  /* ---------- preloader ---------- */
  const preloader = $("#preloader");
  const t0 = performance.now();
  const ready = () => {
    document.body.classList.add("is-ready");
    $$("[data-reveal-manual]").forEach(el => el.classList.add("is-in"));
  };
  const hidePreloader = () => {
    if (!preloader) { ready(); return; }
    if (preloader.classList.contains("is-done")) return;
    const wait = Math.max(0, (reduceMotion ? 0 : 900) - (performance.now() - t0));
    setTimeout(() => {
      preloader.classList.add("is-done");
      ready();
    }, wait);
  };
  if (!preloader) ready();
  else if (document.readyState === "complete") hidePreloader();
  else { addEventListener("load", hidePreloader); setTimeout(hidePreloader, 2500); }

  /* ---------- contact emails ---------- */
  const faqMail = $("#faq-mail");
  if (faqMail) { faqMail.href = `mailto:${CONFIG.contactEmail}`; faqMail.textContent = CONFIG.contactEmail; }
  const footMail = $("#footer-mail"); if (footMail) footMail.href = `mailto:${CONFIG.contactEmail}`;
  const spMail = $("#sponsor-mail");
  if (spMail) spMail.href = `mailto:${CONFIG.sponsorEmail}?subject=${encodeURIComponent("Sponsoring the JVA Product Expo 2026")}`;

  /* ---------- nav: scrolled state, mobile menu ---------- */
  const nav = $("#nav"), burger = $(".nav__burger"), mobile = $("#mobile-menu");
  const setMenu = open => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobile.hidden = !open;
    document.documentElement.classList.toggle("menu-open", open);
  };
  $$("li", mobile).forEach((li, i) => li.style.setProperty("--i", i));
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("a", mobile).forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
  desktop.addEventListener("change", e => { if (e.matches) setMenu(false); });

  /* ---------- nav: Bootcamp and Product Expo lists in the mobile menu (the desktop menus open on hover or focus, in CSS) ---------- */
  $$("[data-drop]").forEach(btn => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open)); panel.hidden = !open;
    });
  });

  /* ---------- scroll-spy ---------- */
  const spyIds = ["about", "sponsors", "faq"];
  const navLinks = $$(".nav__links > li > a, .nav__mobile > ul > li > a").filter(a => a.getAttribute("href").startsWith("#"));
  const bootLink = document.body.classList.contains("is-home") ? $('.nav__droplink[data-section="bootcamp"]') : null;
  const spySections = document.body.classList.contains("is-home") ? spyIds.map(id => document.getElementById(id)).filter(Boolean) : [];
  const setActive = id => {
    navLinks.forEach(a => {
      const on = a.getAttribute("href") === `#${id}`;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    if (bootLink) bootLink.classList.toggle("is-active", id !== "sponsors" && id !== "faq");
  };
  const spy = () => {
    if (!spySections.length) return;
    const line = innerHeight * .35;
    let current = null;
    for (const s of spySections) { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) current = s.id; }
    setActive(current);
  };

  /* ---------- backdrop: animated red mesh-gradient swirl (WebGL2) ---------- */
  const BG = {
    colors: ["#000000", "#140403", "#b0151c", "#000000", "#2c0705"],   // blobs blended by inverse distance (kept deep so copy stays readable)
    speed: .25, distortion: .8, swirl: .6,
    resolution: .35,                                                     // render small and let CSS scale it; the gradient is soft
    fps: 30
  };
  (function initBackdrop() {
    const canvas = $("#bg-gl");
    const gl = canvas && canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, powerPreference: "low-power" });
    if (!gl) return;
    const VS = `#version 300 es
in vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0., 1.); }`;
    const FS = `#version 300 es
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_colors[${BG.colors.length}];
uniform float u_distortion;
uniform float u_swirl;
out vec4 fragColor;
vec2 rot(vec2 p, float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)) * p; }
vec2 blob(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + fract(float(i) / 3.) * .9;
  float c = .8 + fract(float(i + 1) / 4.);
  return .5 + .5 * vec2(sin(t * b + a), cos(t * c + a * 1.5));
}
void main() {
  vec2 uv = (gl_FragCoord.xy - .5 * u_res) / min(u_res.x, u_res.y) + .5;
  float t = .5 * (u_time + 41.5);
  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_distortion * center / i * sin(t + i * .4 * smoothstep(0., 1., uv.y)) * cos(.2 * t + i * 2.4 * smoothstep(0., 1., uv.y));
    uv.y += u_distortion * center / i * cos(t + i * 2. * smoothstep(0., 1., uv.x));
  }
  vec2 p = rot(uv - .5, -3. * u_swirl * radius) + .5;
  vec3 col = vec3(0.);
  float total = 0.;
  for (int i = 0; i < ${BG.colors.length}; i++) {
    float w = 1. / (pow(length(p - blob(i, t)), 3.5) + 1e-3);
    col += u_colors[i] * w;
    total += w;
  }
  fragColor = vec4(col / max(total, 1e-4), 1.);
}`;
    const compile = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null; };
    const vs = compile(gl.VERTEX_SHADER, VS), fs = compile(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);   // one full-screen triangle
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = n => gl.getUniformLocation(prog, n);
    const rgb = hex => [1, 3, 5].map(k => parseInt(hex.slice(k, k + 2), 16) / 255);
    gl.uniform3fv(u("u_colors"), new Float32Array(BG.colors.flatMap(rgb)));
    gl.uniform1f(u("u_distortion"), BG.distortion);
    gl.uniform1f(u("u_swirl"), BG.swirl);
    const uRes = u("u_res"), uTime = u("u_time");
    const size = () => {
      const w = Math.max(1, Math.round(innerWidth * BG.resolution)), h = Math.max(1, Math.round(innerHeight * BG.resolution));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); gl.uniform2f(uRes, w, h); }
    };
    let last = performance.now(), time = 0, first = true;
    const frame = 1000 / BG.fps - 2;
    const draw = now => {
      if (!reduceMotion) requestAnimationFrame(draw);
      if (!first && now - last < frame) return;             // cap the frame rate; the motion is slow anyway
      time += Math.min(.1, Math.max(0, now - last) / 1000) * BG.speed; last = now; first = false;
      size(); gl.uniform1f(uTime, time); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    addEventListener("resize", () => { size(); if (reduceMotion) draw(performance.now()); });
    draw(performance.now());
    canvas.classList.add("is-on");
  })();

  /* ---------- scroll-driven bits (one rAF loop) ---------- */
  const bgDim = $("#bg-dim"), hint = $(".scroll-hint"), totop = $("#totop");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = scrollY;
      nav.classList.toggle("is-scrolled", y > 24);
      if (hint) hint.classList.toggle("is-hidden", y > 40);
      totop.classList.toggle("is-visible", y > innerHeight * .8);
      // full-strength swirl behind the hero, calmer behind content so text stays readable
      if (bgDim) bgDim.style.opacity = Math.min(.4, Math.max(0, (y - innerHeight * .2) / innerHeight) * .5).toFixed(3);
      spy();
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  totop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- reveal on scroll ---------- */
  const revealObs = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealObs.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: "0px 0px 8% 0px" }) : null;
  const reveal = el => revealObs ? revealObs.observe(el) : el.classList.add("is-in");

  /* ---------- hero: rotating word ---------- */
  const word = $("#rotator");
  if (word && !reduceMotion) {
    let i = 0;
    setInterval(() => {
      word.classList.add("is-out");
      setTimeout(() => {
        i = (i + 1) % CONFIG.rotatingWords.length;
        word.textContent = CONFIG.rotatingWords[i];
        word.classList.remove("is-out"); word.classList.add("is-pre");
        void word.offsetWidth;
        word.classList.remove("is-pre");
      }, 450);
    }, 2400);
  }

  /* ---------- hero: countdown ---------- */
  const start = new Date(CONFIG.eventStart).getTime(), end = new Date(CONFIG.eventEnd).getTime();
  const cd = $("#countdown");
  // a changed digit rolls up out of view while the new one rolls in
  const roll = (el, v) => {
    v = String(v);
    if (el.dataset.v === v) return;
    const old = el.dataset.v; el.dataset.v = v;
    el.innerHTML = old === undefined || reduceMotion ? esc(v) : `<span class="roll"><span>${esc(old)}</span><span>${esc(v)}</span></span>`;
  };
  const tick = () => {
    const now = Date.now();
    if (now >= start) {
      const live = now < end;
      cd.classList.add("is-live");
      cd.innerHTML = live
        ? `<div class="countdown__cell"><strong>LIVE NOW</strong><span>Happening in Shibuya</span></div>`
        : `<div class="countdown__cell"><strong>That's a wrap</strong><span>See you at the next launch</span></div>`;
      if (live) setTimeout(tick, 30000);
      return;
    }
    const s = Math.floor((start - now) / 1000);
    roll($("#cd-d"), Math.floor(s / 86400));
    roll($("#cd-h"), pad(Math.floor(s % 86400 / 3600)));
    roll($("#cd-m"), pad(Math.floor(s % 3600 / 60)));
    roll($("#cd-s"), pad(s % 60));
    setTimeout(tick, 1000 - (now % 1000));
  };
  if (cd) tick();

  /* ---------- after the event: Register links become Apply links, on every page ---------- */
  const toApply = () => $$('a[href^="https://luma.com"]').forEach(a => {
    a.href = CONFIG.applyUrl;
    const label = a.classList.contains("cta") && $("span:last-child", a);
    if (label) label.textContent = a.classList.contains("nav__cta") ? CONFIG.applyNavLabel : CONFIG.applyLabel;
    else if (a.classList.contains("ghost")) a.textContent = CONFIG.applyLabel;
    else a.setAttribute("aria-label", CONFIG.applyLabel);   // icon-only link in the footer
  });
  const untilEnd = end - Date.now();
  if (untilEnd <= 0) toApply();
  else if (untilEnd < 2 ** 31 - 1) setTimeout(toApply, untilEnd);   // the page may still be open at 21:00


  /* ---------- schedule: calendar timeline ---------- */
  const gAll = $("#gcal-all");
  if (gAll) gAll.href = gcalUrl({ title: "JVA Startup Product Expo 2026", start: CONFIG.eventStart, end: CONFIG.eventEnd,
    details: `Japan's Venture Academy 8th Cohort Product Expo. Register: ${CONFIG.lumaUrl}` });

  const grid = $("#cal-grid"), legend = $("#cal-legend");
  if (grid) {
    const from = toMin(TIMELINE.from), to = toMin(TIMELINE.to);
    const plus = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4M12 12.5v5M9.5 15h5"/></svg>';
    let lines = "";
    for (let m = from; m <= to; m += 30) {
      lines += `<div class="cal__line${m % 60 ? " is-half" : ""}" style="--t:${m - from}">${m % 60 ? "" : `<span>${pad(Math.floor(m / 60))}:00</span>`}</div>`;
    }
    const events = SCHEDULE.map(ev => {
      const c = CATEGORIES[ev.cat] || { label: "", color: "#ffffff" };
      const [x, w] = TIMELINE.lanes[ev.lane || 0];
      const len = toMin(ev.end) - toMin(ev.start);
      const href = gcalUrl({ title: `${ev.title} · JVA Product Expo 2026`, start: at(ev.start), end: at(ev.end),
        details: `${ev.desc}\n\nJVA Startup Product Expo 2026. Register: ${CONFIG.lumaUrl}` });
      return `<a class="cal__ev${len < 30 ? " is-short" : ""}" data-cat="${ev.cat}" href="${href}" target="_blank" rel="noopener noreferrer"
          style="--s:${toMin(ev.start) - from};--len:${len};--x:${x};--w:${w};--c:${c.color}"
          aria-label="${esc(`${ev.title}, ${ev.start} to ${ev.end}. Add to Google Calendar`)}">
          <span class="cal__time">${esc(ev.start)} – ${esc(ev.end)}</span>
          <span class="cal__title">${esc(ev.title)}</span>
          <span class="cal__desc">${esc(ev.desc)}</span>
          <span class="cal__add" title="Add to Google Calendar">${plus}</span>
        </a>`;
    }).join("");
    const end = `<div class="cal__end" style="--t:${toMin(SCHEDULE_END.time) - from}" aria-hidden="true"><span>${esc(SCHEDULE_END.time)} · ${esc(SCHEDULE_END.label)}</span></div>`;
    grid.style.setProperty("--span", to - from);
    grid.innerHTML = `<div class="cal__inner">${lines}${events}${end}<div class="cal__now" id="cal-now" hidden><span>Now</span></div></div>`;

    // legend chips double as filters
    const used = [...new Set(SCHEDULE.map(e => e.cat))];
    legend.innerHTML = used.map(k => `<button class="chip" type="button" data-cat="${k}" aria-pressed="true" style="--c:${CATEGORIES[k].color}">${esc(CATEGORIES[k].label)}</button>`).join("");
    legend.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(on));
      $$(`.cal__ev[data-cat="${b.dataset.cat}"]`, grid).forEach(ev => { ev.classList.toggle("is-dim", !on); ev.tabIndex = on ? 0 : -1; });
    });

    // red "now" line on the day itself, like a calendar app
    const nowEl = $("#cal-now");
    const moveNow = () => {
      const t = (Date.now() - new Date(at(TIMELINE.from)).getTime()) / 60000;
      const show = t >= 0 && t <= to - from;
      nowEl.hidden = !show;
      if (show) nowEl.style.setProperty("--t", t.toFixed(1));
    };
    moveNow(); setInterval(moveNow, 30000);
  }

  /* ---------- mentors & lecturers marquee ---------- */
  const nameItem = (p, role, hidden) => {
    const o = typeof p === "string" ? { name: p } : p;
    const body = `<i>${esc(role)}</i><span class="nm__name">${esc(o.name)}</span>${o.org ? `<small>${esc(o.org)}</small>` : ""}`;
    const aria = hidden ? ' aria-hidden="true"' : "";
    if (!o.url) return `<span class="nm"${aria}>${body}</span>`;
    // The repeated copies that keep the loop seamless stay out of the tab order.
    return `<a class="nm nm--link" href="${esc(o.url)}" target="_blank" rel="noopener noreferrer"${aria}${hidden ? ' tabindex="-1"' : ""}>${body}</a>`;
  };
  const nameRow = (list, role) => {
    if (!list.length) return "";
    let half = [...list]; while (half.length < 10) half = half.concat(list);
    return [...half, ...half].map((p, k) => nameItem(p, role, k >= list.length)).join("");
  };
  const nm1 = $("#names-mentors"), nm2 = $("#names-lecturers");
  if (nm1) nm1.innerHTML = nameRow(MENTORS, "Mentor");
  if (nm2) nm2.innerHTML = nameRow(LECTURERS, "Lecturer");
  // Same scroll speed (px/s) whatever the names and companies add up to, so a long row doesn't race.
  const NAMES_SPEED = 90;
  const paceNames = () => [nm1, nm2].forEach(el => { if (el && el.scrollWidth) el.style.animationDuration = `${(el.scrollWidth / 2 / NAMES_SPEED).toFixed(1)}s`; });
  paceNames();
  if (document.fonts) document.fonts.ready.then(paceNames);

  /* ---------- judges carousel ---------- */
  const SIL = '<svg viewBox="0 0 200 220" aria-hidden="true"><circle cx="100" cy="78" r="44"/><path d="M14 220c0-52 38-92 86-92s86 40 86 92z"/></svg>';
  const ctrack = $("#carousel-track"), dotsEl = $("#carousel-dots"), carousel = $("#carousel");
  if (ctrack) {
    ctrack.innerHTML = JUDGES.map((p, i) => `
      <article class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${JUDGES.length}">
        <div class="slide__avatar">${SIL}<span class="q" aria-hidden="true">?</span></div>
        <div>
          <p class="slide__role">${esc(p.role)}</p>
          <h3 class="slide__name"><span class="redact" aria-hidden="true"></span><span class="sr-only">To be announced</span></h3>
          <p class="slide__text">To be announced. We'll reveal the judges soon. Follow JVA on Instagram so you don't miss the announcement.</p>
          <div class="slide__tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </article>`).join("");
    dotsEl.innerHTML = JUDGES.map((p, i) => `<button type="button" role="tab" aria-label="Show slide ${i + 1}: ${esc(p.role)}" aria-selected="${i === 0}"></button>`).join("");
    const slides = $$(".slide", ctrack), dots = $$("button", dotsEl);
    let cur = 0, timer = null;
    const go = n => {
      cur = (n + slides.length) % slides.length;
      ctrack.style.transform = `translateX(${-cur * 100}%)`;
      slides.forEach((s, k) => { s.inert = k !== cur; s.setAttribute("aria-hidden", String(k !== cur)); });
      dots.forEach((d, k) => d.setAttribute("aria-selected", String(k === cur)));
    };
    let onScreen = false;
    const play = () => { stop(); if (reduceMotion || !onScreen) return; timer = setInterval(() => go(cur + 1), 6000); };
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; play(); }, { threshold: .4 }).observe(carousel);
    const stop = () => { clearInterval(timer); timer = null; };
    $$(".carousel__btn", carousel).forEach(b => b.addEventListener("click", () => { go(cur + Number(b.dataset.dir)); play(); }));
    dots.forEach((d, k) => d.addEventListener("click", () => { go(k); play(); }));
    carousel.addEventListener("mouseenter", stop); carousel.addEventListener("mouseleave", play);
    carousel.addEventListener("focusin", stop); carousel.addEventListener("focusout", play);
    carousel.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(cur - 1); if (e.key === "ArrowRight") go(cur + 1); });
    let sx = null;
    ctrack.addEventListener("pointerdown", e => { sx = e.clientX; });
    ctrack.addEventListener("pointerup", e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); play(); } });
    go(0); play();
  }

  /* ---------- startups marquee ---------- */
  const widths = [118, 92, 136, 104, 126, 98];
  const chip = (n, hidden) => `<span class="team"${hidden ? ' aria-hidden="true"' : ""}><span class="team__id">TEAM_${pad(n)}</span><span class="team__name" style="width:${widths[(n - 1) % widths.length]}px"></span><span class="team__note">Declassified Dec 15</span></span>`;
  // two identical halves so the -50% keyframe loops seamlessly; only the first pass of row 1 is read out
  const row = (order, readable) => {
    const half = [...order, ...order];
    return [...half, ...half].map((n, k) => chip(n, !readable || k >= order.length)).join("");
  };
  const mq1 = $("#mq-1"), mq2 = $("#mq-2");
  if (mq1) mq1.innerHTML = row([1, 2, 3, 4, 5, 6], true);
  if (mq2) mq2.innerHTML = row([4, 6, 2, 5, 1, 3], false);

  /* ---------- photos ---------- */
  const photoUrl = (id, thumb) => `assets/img/photos/${id.split("-")[0]}/${id}${thumb ? "-thumb" : ""}.webp`;

  /* ---------- home hero: photo belts, faster while the page scrolls ---------- */
  const beltEls = [[$("#belt-top"), HERO_BELTS.top, -1], [$("#belt-bottom"), HERO_BELTS.bottom, 1]].filter(([el]) => el);
  if (beltEls.length) {
    const belts = beltEls.map(([el, ids, dir]) => {
      const set = ids.map(id => `<img src="${photoUrl(id, true)}" alt="" width="640" height="427" draggable="false" decoding="async">`).join("");
      el.innerHTML = set + set;                                  // two copies, so the loop has no seam
      const b = { el, dir, n: ids.length, pos: Math.random() * 300, period: 0, hover: 0, over: false };
      el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") b.over = true; });
      el.addEventListener("pointerleave", () => { b.over = false; });
      return b;
    });
    const measure = () => belts.forEach(b => { const k = b.el.children; b.period = k[b.n].offsetLeft - k[0].offsetLeft; });
    const place = b => {
      if (!b.period) return;
      const p = ((b.pos % b.period) + b.period) % b.period;
      b.el.style.transform = `translate3d(${(b.dir < 0 ? -p : p - b.period).toFixed(1)}px,0,0)`;
    };
    measure(); belts.forEach(place);
    addEventListener("resize", () => { measure(); belts.forEach(place); });
    if (!reduceMotion) {
      let lastY = scrollY, moved = 0, speed = 0, last = 0, raf = 0, inView = true;
      addEventListener("scroll", () => { moved += Math.abs(scrollY - lastY); lastY = scrollY; }, { passive: true });
      const frame = now => {
        const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
        speed += (moved / Math.max(dt, .001) - speed) * (1 - Math.exp(-dt * 6)); moved = 0;
        const boost = Math.min(1, speed / 1800);
        belts.forEach(b => {
          b.hover += ((b.over ? 1 : 0) - b.hover) * (1 - Math.exp(-dt * 6));
          b.pos += (30 + boost * 480) * (1 - .85 * b.hover) * dt;
          place(b);
        });
        raf = requestAnimationFrame(frame);
      };
      const run = () => { if (!raf && inView && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
      const halt = () => { cancelAnimationFrame(raf); raf = 0; };
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) run(); else halt(); }).observe($(".hero"));
      document.addEventListener("visibilitychange", () => { if (document.hidden) halt(); else run(); });
      run();
    }
  }

  /* ---------- past cohorts: season rail, photo bento, lightbox ---------- */
  const rail = $("#rail"), seasonBox = $("#season");
  if (rail && seasonBox) {
    const arrow = '<span class="cta__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>';
    let current = (SEASONS.find(s => s.photos) || SEASONS[0]).id;
    const drawRail = () => {
      rail.innerHTML = SEASONS.map(s => `<button class="rail__item" type="button" data-id="${esc(s.id)}" aria-pressed="${s.id === current}">${esc(s.season)}${s.upcoming ? "<small>Now</small>" : ""}</button>`).join("");
    };
    const drawSeason = () => {
      const s = SEASONS.find(x => x.id === current);
      if (s.upcoming) {
        seasonBox.innerHTML = `<p class="season__meta"><b>${esc(s.title)}</b> · ${esc(s.date)}</p>
          <div class="season__soon">
            <p>Photos go up here after the expo.</p>
            <a class="cta" href="${esc(CONFIG.lumaUrl)}" target="_blank" rel="noopener">${arrow}<span>Register for the Expo</span></a></div>`;
        if (Date.now() >= new Date(CONFIG.eventEnd).getTime()) toApply();
        return;
      }
      seasonBox.innerHTML = `<p class="season__meta"><b>${esc(s.title)}</b> · ${esc(s.date)}</p>
        <div class="bento">${s.photos.slice(0, 5).map((id, i) => `<button type="button" data-i="${i}" aria-label="Open photo ${i + 1} of ${s.photos.length}"><img src="${photoUrl(id, true)}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div>
        <div class="season__more"><button class="ghost" type="button" data-i="0">See all ${s.photos.length} photos</button>
          ${s.album ? `<a class="ghost" href="${esc(s.album)}" target="_blank" rel="noopener">Full album${s.albumCount ? ` (${s.albumCount} photos)` : ""} <span aria-hidden="true">↗</span><span class="sr-only"> on Google Photos, opens in a new tab</span></a>` : ""}</div>`;
    };
    rail.addEventListener("click", e => {
      const b = e.target.closest(".rail__item"); if (!b || b.dataset.id === current) return;
      current = b.dataset.id; drawRail(); drawSeason();
      $(`[data-id="${current}"]`, rail).focus();
    });
    drawRail(); drawSeason();

    const lb = $("#lb"), lbImg = $("#lb-img"), lbCount = $("#lb-count");
    let set = null, idx = 0, back = null;
    const show = () => {
      lbImg.src = photoUrl(set.photos[idx]);
      const n = +set.photos[idx].split("-")[1], part = (set.parts || []).find(([a, b]) => n >= a && n <= b);
      const label = part ? part[2] : set.title;
      lbImg.alt = `${set.season} ${label}, photo ${idx + 1}`;
      lbCount.innerHTML = `<span>${esc(set.season)} · ${esc(label)}</span> <b>${idx + 1} / ${set.photos.length}</b>`;
      new Image().src = photoUrl(set.photos[(idx + 1) % set.photos.length]);   // warm the next one
    };
    const open = (s, i, from) => { set = s; idx = i; back = from; show(); lb.hidden = false; document.documentElement.style.overflow = "hidden"; $("#lb-close").focus(); };
    const close = () => { lb.hidden = true; document.documentElement.style.overflow = ""; if (back) back.focus(); };
    const step = d => { idx = (idx + d + set.photos.length) % set.photos.length; show(); };
    seasonBox.addEventListener("click", e => {
      const b = e.target.closest("[data-i]"); if (!b) return;
      open(SEASONS.find(x => x.id === current), +b.dataset.i, b);
    });
    $("#lb-close").addEventListener("click", close);
    $("#lb-prev").addEventListener("click", () => step(-1));
    $("#lb-next").addEventListener("click", () => step(1));
    lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb__fig")) close(); });
    addEventListener("keydown", e => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "Tab") {                                 // keep focus inside the viewer
        const f = $$("button", lb), first = f[0], lastB = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastB.focus(); }
        else if (!e.shiftKey && document.activeElement === lastB) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- FAQ ---------- */
  const faqList = $("#faq-list");
  if (faqList) {
    const chev = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    // an answer is plain text, or { id, intro, steps: [[title, text]], cta: { href, label } }; with an id, #id opens it
    const answer = a => typeof a === "string" ? `<p>${esc(a)}</p>` :
      (a.intro ? `<p class="faq__intro">${esc(a.intro)}</p>` : "") +
      `<ol class="faq__steps">${a.steps.map(([t, d], i) => `<li><span class="faq__num" aria-hidden="true">${i + 1}</span><div><b><small>Step ${pad(i + 1)}</small>${esc(t)}</b><p>${esc(d)}</p></div></li>`).join("")}</ol>` +
      (a.cta ? `<p><a class="faq__link" href="${esc(a.cta.href)}" target="_blank" rel="noopener noreferrer">${esc(a.cta.label)} ↗</a></p>` : "");
    let n = 0;
    const only = faqList.dataset.faqGroup;   // e.g. the expo page lists just its own group
    faqList.innerHTML = FAQ.filter(g => !only || g.group === only).map(g => `
      <div class="faq__group" data-reveal="up">
        <h3 class="faq__label">${esc(g.group)}</h3>
        ${g.items.map(([q, a]) => { n++; return `
          <div class="faq__item"${a.id ? ` id="${esc(a.id)}"` : ""}>
            <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-a-${n}" id="faq-q-${n}">${esc(q)}${chev}</button>
            <div class="faq__a" id="faq-a-${n}" role="region" aria-labelledby="faq-q-${n}"><div>${answer(a)}</div></div>
          </div>`; }).join("")}
      </div>`).join("");
    faqList.addEventListener("click", e => {
      const b = e.target.closest(".faq__q"); if (!b) return;
      b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true"));
    });
    const openFromHash = () => {
      const item = location.hash.length > 1 && faqList.querySelector(`.faq__item[id="${CSS.escape(location.hash.slice(1))}"]`);
      if (!item) return;
      item.querySelector(".faq__q").setAttribute("aria-expanded", "true");
      const land = () => item.scrollIntoView({ block: "start", behavior: "instant" });
      land();
      // sections above can still change height while the page settles, so land again once it has
      addEventListener("load", land, { once: true }); setTimeout(land, 800);
    };
    openFromHash();
    addEventListener("hashchange", openFromHash);
  }

  /* ---------- expo page: run of show at a glance (main column of SCHEDULE) ---------- */
  const expoRun = $("#expo-run");
  if (expoRun) {
    const [endTitle, endNote] = SCHEDULE_END.label.split(" · ");
    const runs = SCHEDULE.filter(ev => !ev.lane);
    expoRun.innerHTML = runs.map((ev, k) =>
      `<li style="--i:${k};--c:${(CATEGORIES[ev.cat] || {}).color || "#fff"}"><time>${esc(ev.start)}</time><div><b>${esc(ev.title)}</b></div></li>`).join("") +
      `<li class="is-end" style="--i:${runs.length}"><time>${esc(SCHEDULE_END.time)}</time><div><b>${esc(endTitle)}</b>${endNote ? `<small>${esc(endNote)}</small>` : ""}</div></li>`;
    // on the night, the session running now gets a "Now" tag
    const markNow = () => {
      const now = Date.now();
      runs.forEach((ev, k) => expoRun.children[k].classList.toggle("is-now", now >= Date.parse(at(ev.start)) && now < Date.parse(at(ev.end))));
    };
    markNow(); setInterval(markNow, 30000);
  }

  /* ---------- add to calendar ---------- */
  const calBtn = $("#add-cal");
  if (calBtn) {
    const title = "JVA Startup Product Expo 2026";
    const details = `Japan's Venture Academy 8th Cohort Product Expo. Register: ${CONFIG.lumaUrl}`;
    const gcal = gcalUrl({ title, start: CONFIG.eventStart, end: CONFIG.eventEnd, details });
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//JVA//Product Expo//EN", "BEGIN:VEVENT",
      `UID:jva-product-expo-2026@japansventureacademy.com`, `DTSTAMP:${stamp(new Date().toISOString())}`,
      `DTSTART:${stamp(CONFIG.eventStart)}`, `DTEND:${stamp(CONFIG.eventEnd)}`, `SUMMARY:${title}`,
      `DESCRIPTION:${details}`, `LOCATION:${CONFIG.venue.replace(/,/g, "\\,")}`, `URL:${CONFIG.lumaUrl}`,
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const menu = document.createElement("div");
    menu.className = "calmenu"; menu.hidden = true; menu.id = "cal-menu";
    menu.innerHTML = `<a href="${gcal}" target="_blank" rel="noopener noreferrer">Google Calendar</a>
      <a href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}" download="jva-product-expo-2026.ics">Apple / Outlook (.ics)</a>`;
    calBtn.after(menu);
    calBtn.setAttribute("aria-expanded", "false"); calBtn.setAttribute("aria-controls", "cal-menu");
    const setCal = open => {
      if (open) { // anchor the menu just above the button, wherever it wrapped to
        menu.style.left = `${calBtn.offsetLeft}px`; menu.style.right = "auto";
        menu.style.bottom = `${calBtn.parentElement.offsetHeight - calBtn.offsetTop + 10}px`;
      }
      menu.hidden = !open; calBtn.setAttribute("aria-expanded", String(open));
    };
    calBtn.addEventListener("click", e => { e.stopPropagation(); setCal(menu.hidden); });
    $$("a", menu).forEach(a => a.addEventListener("click", () => setCal(false)));
    document.addEventListener("click", e => { if (!menu.hidden && !menu.contains(e.target)) setCal(false); });
    addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { setCal(false); calBtn.focus(); } });
  }

  /* ---------- animated panel borders only run while visible ---------- */
  if ("IntersectionObserver" in window) {
    const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("is-live", e.isIntersecting)));
    $$(".gborder").forEach(el => live.observe(el));
  }

  /* ---------- go ---------- */
  $$("[data-reveal]:not([data-reveal-manual])").forEach(reveal);
  onScroll();
})();
