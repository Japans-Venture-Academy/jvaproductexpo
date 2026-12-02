/* JVA Startup Product Expo 2026 — site behaviour */
(() => {
  "use strict";

  /* ===================== EDIT ME ===================== */
  const CONFIG = {
    lumaUrl: "https://luma.com/rqb2cl1r?tk=0NfTob",            // the Register buttons in the HTML link here too
    eventDate: "2026-12-15",                                    // all times below are JST (+09:00)
    eventStart: "2026-12-15T18:30:00+09:00",
    eventEnd: "2026-12-15T21:00:00+09:00",
    contactEmail: "japansventureacademy@gmail.com",
    sponsorEmail: "partnerships.jva@gmail.com",
    venue: "Sakura Deeptech Shibuya, Shibuya, Tokyo",
    rotatingWords: ["founders", "builders", "investors", "coaches", "students", "dreamers"]
  };

  // Calendar timeline. `lane` 0 = main program column, 1 = side column (runs in parallel).
  const CATEGORIES = {
    checkin: { label: "Check-in", color: "#f59e0b" },
    showcase: { label: "Showcase", color: "#ff1a1a" },
    network: { label: "Networking", color: "#3b82f6" },
    booth: { label: "Startup Booth", color: "#10b981" }
  };
  const TIMELINE = { from: "18:00", to: "21:30", lanes: [[0, .64], [.64, .36]] };
  const SCHEDULE = [
    { start: "18:30", end: "18:45", title: "Registration", desc: "Doors open. Check in and grab a drink.", cat: "checkin", lane: 0 },
    { start: "18:45", end: "19:50", title: "Opening & product showcase", desc: "Opening and the Fall 2026 cohort product showcase.", cat: "showcase", lane: 0 },
    { start: "19:50", end: "21:00", title: "Networking", desc: "Meet the founders, coaches, investors and guests.", cat: "network", lane: 0 },
    { start: "18:30", end: "21:00", title: "Startup Booth", desc: "Running all evening. Find an internship or your next role here!", cat: "booth", lane: 1 }
  ];
  const SCHEDULE_END = { time: "21:00", label: "Event ends · See you at the next launch" };

  // Thank-you marquee. Replace the placeholders with real names.
  // Each entry can be a plain name ("Jane Doe") or { name: "Jane Doe", org: "Acme" }.
  const MENTORS = ["Name Surname", "Name Surname", "Name Surname", "Name Surname", "Name Surname", "Name Surname"];
  const LECTURERS = ["Name Surname", "Name Surname", "Name Surname", "Name Surname", "Name Surname", "Name Surname"];

  const SPEAKERS = [
    { role: "Keynote speaker", tags: ["Keynote", "Opening"] },
    { role: "Judge", tags: ["Judging", "Founder"] },
    { role: "Judge", tags: ["Judging", "Investor"] },
    { role: "Judge", tags: ["Judging", "Coach"] }
  ];

  const FAQ = [
    { group: "General", items: [
      ["What is the JVA Startup Bootcamp?", "Japan's Venture Academy's flagship program: three months where student teams go from a blank page to a live demo, with 12 lectures, a dedicated mentor and weekly check-ins. The Product Expo is the cohort's launch night."],
      ["Who can attend?", "Students curious about building products, startup enthusiasts, founders, investors, and anyone who wants to see the next generation of entrepreneurs."],
      ["Do I need to register?", "Yes. Hit Register at the top of the page to sign up on Luma, so we can plan for the right number of guests."],
      ["What language is the event in?", "The event is hosted in English."]
    ]},
    { group: "On the day", items: [
      ["What time should I arrive?", "Registration opens at 18:30 and the program starts at 18:45. Networking begins at 19:50 if you can only make it later."],
      ["Are startups hiring?", "Yes. The Startup Booth runs from 18:30 to 21:00. Come find an internship or your next role."],
      ["How can my company sponsor or exhibit?", "Email the JVA partnerships team and we'll get back to you with the sponsor options."],
      ["How do I join the next cohort?", "Applications for the next bootcamp cohort are open. Use the \"Apply for the next cohort\" button in the About section to sign up."]
    ]}
  ];

  // Cohort Teams page (teams.html). Photo paths are relative to assets/img/cohort/.
  // Each member is [name, university, faculty, year]. Product and pitch show as redacted
  // bars until CONFIG.eventStart (anyone reading this file can still see them).
  const COHORT = { number: 8, season: "Fall 2026" };
  const TEAMS = [
    { name: "Team Hexa", photo: "teams/team-01.jpg", product: "Aero Command",
      pitch: "Turns off-the-shelf drones into autonomous flood-rescue units.",
      members: [
        ["Tan Soon Seng", "Universiti Malaya", "Engineering", "Senior"],
        ["Eugene Ang Soosay", "Universiti Malaya", "Engineering", "Senior"],
        ["Teo Yan Khai", "Universiti Malaya", "Medicine", "Junior"],
        ["Lee Jia Shern", "Universiti Malaya", "Science", "Sophomore"],
        ["Tan Hui Shi", "Universiti Malaya", "Business and Economics", "Sophomore"],
        ["Ong Zheng Xi", "Universiti Malaya", "Computer Science and IT", "Sophomore"]
      ] },
    { name: "Kumo Labs", photo: "teams/team-02.jpg", product: "Mochi",
      pitch: "A study buddy that turns lecture slides into spaced-repetition quizzes.",
      members: [["Member name", "Waseda University", "Commerce", "Junior"], ["Member name", "Waseda University", "Science and Engineering", "Sophomore"], ["Member name", "Keio University", "Economics", "Senior"], ["Member name", "Keio University", "Policy Management", "Junior"]] },
    { name: "Team Torii", photo: "teams/team-03.jpg", product: "Nomad Desk",
      pitch: "Finds quiet, laptop-friendly cafés near you in real time.",
      members: [["Member name", "Sophia University", "Liberal Arts", "Senior"], ["Member name", "Sophia University", "Science and Technology", "Junior"], ["Member name", "Temple University Japan", "Business", "Sophomore"], ["Member name", "Temple University Japan", "Communication", "Junior"], ["Member name", "Sophia University", "Economics", "Freshman"]] },
    { name: "Shift", photo: "teams/team-04.jpg", product: "ShiftMate",
      pitch: "Shift scheduling for part-time student workers and the small shops that hire them.",
      members: [["Member name", "The University of Tokyo", "Engineering", "Master's"], ["Member name", "The University of Tokyo", "Economics", "Senior"], ["Member name", "Hitotsubashi University", "Commerce", "Junior"], ["Member name", "Hitotsubashi University", "Law", "Sophomore"]] },
    { name: "Team Sakura", photo: "teams/team-05.jpg", product: "Kaeru",
      pitch: "Walks international students through ward-office paperwork, in English.",
      members: [["Member name", "International Christian University", "Liberal Arts", "Senior"], ["Member name", "International Christian University", "Liberal Arts", "Junior"], ["Member name", "Meiji University", "Global Japanese Studies", "Sophomore"], ["Member name", "Meiji University", "Information and Communication", "Junior"], ["Member name", "Rikkyo University", "Business", "Sophomore"]] },
    { name: "Ember", photo: "teams/team-06.jpg", product: "Loop",
      pitch: "Lets students rent out the gear they rarely use to classmates nearby.",
      members: [["Member name", "Tokyo Institute of Technology", "Engineering", "Junior"], ["Member name", "Tokyo Institute of Technology", "Computing", "Senior"], ["Member name", "Keio University", "Environment and Information Studies", "Sophomore"], ["Member name", "Waseda University", "Political Science", "Junior"]] }
  ];
  // One group photo per past cohort, oldest first. The last one starts open.
  const PAST_COHORTS = [
    { n: 1, season: "Spring 2023", photo: "past/cohort-01.jpg", caption: "Where it started: the first JVA bootcamp." },
    { n: 2, season: "Fall 2023", photo: "past/cohort-02.jpg", caption: "Launch night at CIC Tokyo." },
    { n: 3, season: "Spring 2024", photo: "past/cohort-03.jpg", caption: "Late-night demos and the first sold-out expo." },
    { n: 4, season: "Fall 2024", photo: "past/cohort-04.jpg", caption: "Founders, mentors and investors at one table." },
    { n: 5, season: "Spring 2025", photo: "past/cohort-05.jpg", caption: "The biggest Product Expo so far." },
    { n: 6, season: "Fall 2025", photo: "past/cohort-06.jpg", caption: "A full room, on the stairs and off them." },
    { n: 7, season: "Spring 2026", photo: "past/cohort-07.jpg", caption: "Seven cohorts launched. The eighth is next." }
  ];
  // Photos for the scrolling strip between the two sections (8 or more looks best).
  const GALLERY = ["gallery/01.jpg", "gallery/02.jpg", "gallery/03.jpg", "gallery/04.jpg", "gallery/05.jpg", "gallery/06.jpg",
    "gallery/07.jpg", "gallery/08.jpg", "gallery/09.jpg", "gallery/10.jpg", "gallery/11.jpg", "gallery/12.jpg"];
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

  /* ---------- scroll-spy ---------- */
  const spyIds = ["about", "sponsors", "faq"];
  const navLinks = $$(".nav__links a, .nav__mobile li a").filter(a => a.getAttribute("href").startsWith("#"));
  const spySections = document.body.classList.contains("is-home") ? spyIds.map(id => document.getElementById(id)).filter(Boolean) : [];
  const setActive = id => navLinks.forEach(a => {
    const on = a.getAttribute("href") === `#${id}`;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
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
    $("#cd-d").textContent = Math.floor(s / 86400);
    $("#cd-h").textContent = pad(Math.floor(s % 86400 / 3600));
    $("#cd-m").textContent = pad(Math.floor(s % 3600 / 60));
    $("#cd-s").textContent = pad(s % 60);
    setTimeout(tick, 1000 - (now % 1000));
  };
  if (cd) tick();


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
    return `<span class="nm"${hidden ? ' aria-hidden="true"' : ""}><i>${esc(role)}</i>${esc(o.name)}${o.org ? `<small>${esc(o.org)}</small>` : ""}</span>`;
  };
  const nameRow = (list, role) => {
    if (!list.length) return "";
    let half = [...list]; while (half.length < 10) half = half.concat(list);
    return [...half, ...half].map((p, k) => nameItem(p, role, k >= list.length)).join("");
  };
  const nm1 = $("#names-mentors"), nm2 = $("#names-lecturers");
  if (nm1) nm1.innerHTML = nameRow(MENTORS, "Mentor");
  if (nm2) nm2.innerHTML = nameRow(LECTURERS, "Lecturer");

  /* ---------- speakers carousel ---------- */
  const SIL = '<svg viewBox="0 0 200 220" aria-hidden="true"><circle cx="100" cy="78" r="44"/><path d="M14 220c0-52 38-92 86-92s86 40 86 92z"/></svg>';
  const ctrack = $("#carousel-track"), dotsEl = $("#carousel-dots"), carousel = $("#carousel");
  if (ctrack) {
    ctrack.innerHTML = SPEAKERS.map((p, i) => `
      <article class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SPEAKERS.length}">
        <div class="slide__avatar">${SIL}<span class="q" aria-hidden="true">?</span></div>
        <div>
          <p class="slide__role">${esc(p.role)}</p>
          <h3 class="slide__name"><span class="redact" aria-hidden="true"></span><span class="sr-only">To be announced</span></h3>
          <p class="slide__text">To be announced. The lineup reveal is coming soon. Follow JVA on Instagram so you don't miss the announcement.</p>
          <div class="slide__tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </article>`).join("");
    dotsEl.innerHTML = SPEAKERS.map((p, i) => `<button type="button" role="tab" aria-label="Show slide ${i + 1}: ${esc(p.role)}" aria-selected="${i === 0}"></button>`).join("");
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

  /* ---------- cohort teams page ---------- */
  const IMG = "assets/img/cohort/";
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  // product names stay redacted until the doors open; flips live if the page is open at 18:30
  const untilLaunch = Date.parse(CONFIG.eventStart) - Date.now();
  document.documentElement.classList.toggle("is-declassified", untilLaunch <= 0);
  if (untilLaunch > 0 && untilLaunch < 864e5) setTimeout(() => document.documentElement.classList.add("is-declassified"), untilLaunch);

  const teamGrid = $("#team-grid"), dlg = $("#team-dialog");
  if (teamGrid) {
    const schools = t => [...new Set(t.members.map(m => m[1]))].join(" · ");
    teamGrid.innerHTML = TEAMS.map((t, i) => `
      <article class="tcard" data-reveal="up" style="--d:${(i % 3) * .08}s">
        <div class="tcard__media"><img src="${IMG}${esc(t.photo)}" alt="${esc(t.name)}" loading="lazy" decoding="async"><span class="tcard__id">TEAM_${pad(i + 1)}</span></div>
        <div class="tcard__body">
          <h3 class="tcard__name">${esc(t.name)}</h3>
          <p class="tcard__label"><span class="when-pre">Product · classified</span><span class="when-post">Product</span></p>
          <p class="tcard__product"><b class="redact redact--hi">${esc(t.product)}</b></p>
          <p class="tcard__pitch"><span class="redact">${esc(t.pitch)}</span></p>
          <div class="tcard__foot">
            <span class="tcard__meta">${t.members.length} members · ${esc(schools(t))}</span>
            <button class="tcard__open" type="button" data-team="${i}">View team ${arrow}</button>
          </div>
        </div>
      </article>`).join("");

    if (dlg && dlg.showModal) {
      let cur = 0;
      const fill = i => {
        cur = (i + TEAMS.length) % TEAMS.length;
        const t = TEAMS[cur];
        $("#tdlg-img").src = $("#tdlg-fill").src = IMG + t.photo;
        $("#tdlg-img").alt = t.name;
        $("#tdlg-id").textContent = `TEAM_${pad(cur + 1)} · Cohort ${pad(COHORT.number)}`;
        $("#tdlg-title").textContent = t.name;
        $("#tdlg-product").textContent = t.product;
        $("#tdlg-pitch").textContent = t.pitch;
        $("#tdlg-members").innerHTML = t.members.map(([name, ...info]) =>
          `<li><b>${esc(name)}</b><span>${info.filter(Boolean).map(esc).join(" · ")}</span></li>`).join("");
        $("#tdlg-count").textContent = `${cur + 1} / ${TEAMS.length}`;
        $(".tdlg__body", dlg).scrollTop = 0;
      };
      teamGrid.addEventListener("click", e => {
        const b = e.target.closest("[data-team]");
        if (b) { fill(+b.dataset.team); dlg.showModal(); }
      });
      dlg.addEventListener("click", e => {
        if (e.target === dlg || e.target.closest(".tdlg__close")) dlg.close();
        const step = e.target.closest("[data-step]");
        if (step) fill(cur + Number(step.dataset.step));
      });
      dlg.addEventListener("keydown", e => {
        if (e.key === "ArrowRight") fill(cur + 1);
        if (e.key === "ArrowLeft") fill(cur - 1);
      });
    }
  }

  // photo strip: two identical halves so the -50% keyframe loops seamlessly
  const strip = (el, list) => {
    if (!el || !list.length) return;
    el.innerHTML = [...list, ...list].map((src, k) =>
      `<figure class="strip__photo"${k >= list.length ? ' aria-hidden="true"' : ""}><img src="${IMG}${esc(src)}" alt="" decoding="async"></figure>`).join("");
  };
  strip($("#strip-1"), GALLERY);
  strip($("#strip-2"), [...GALLERY].reverse());

  // past cohorts: hover, focus or tap a panel to open it
  const arch = $("#archive-list");
  if (arch) {
    const last = PAST_COHORTS.length - 1;
    arch.innerHTML = PAST_COHORTS.map((c, i) => `
      <button class="arch__item${i === last ? " is-open" : ""}" type="button">
        <img class="arch__img" src="${IMG}${esc(c.photo)}" alt="Cohort ${pad(c.n)}, ${esc(c.season)}" loading="lazy" decoding="async">
        <span class="arch__shade"></span>
        <span class="arch__tab" aria-hidden="true"><b>${pad(c.n)}</b>${esc(c.season)}</span>
        <span class="arch__info">
          <span class="arch__no">Cohort ${pad(c.n)}</span>
          <span class="arch__title">${esc(c.season)}</span>
          <span class="arch__cap">${esc(c.caption)}</span>
        </span>
      </button>`).join("");
    const open = item => {
      if (!item || item.classList.contains("is-open")) return;
      $$(".arch__item", arch).forEach(b => b.classList.toggle("is-open", b === item));
    };
    const hover = matchMedia("(hover: hover)");
    arch.addEventListener("mouseover", e => { if (hover.matches) open(e.target.closest(".arch__item")); });
    arch.addEventListener("focusin", e => open(e.target.closest(".arch__item")));
    arch.addEventListener("click", e => open(e.target.closest(".arch__item")));
  }

  /* ---------- FAQ ---------- */
  const faqList = $("#faq-list");
  if (faqList) {
    const chev = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    let n = 0;
    faqList.innerHTML = FAQ.map(g => `
      <div class="faq__group" data-reveal="up">
        <h3 class="faq__label">${esc(g.group)}</h3>
        ${g.items.map(([q, a]) => { n++; return `
          <div class="faq__item">
            <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-a-${n}" id="faq-q-${n}">${esc(q)}${chev}</button>
            <div class="faq__a" id="faq-a-${n}" role="region" aria-labelledby="faq-q-${n}"><div><p>${esc(a)}</p></div></div>
          </div>`; }).join("")}
      </div>`).join("");
    faqList.addEventListener("click", e => {
      const b = e.target.closest(".faq__q"); if (!b) return;
      b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true"));
    });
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

  /* ---------- cursor: a faint rocket-exhaust trail behind the mouse ---------- */
  (function cursorFire() {
    if (reduceMotion || !matchMedia("(pointer: fine)").matches) return;
    const cv = document.createElement("canvas"), ctx = cv.getContext("2d");
    cv.className = "cursor-fx"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    let dpr = 1;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
    size(); addEventListener("resize", size);
    const sprite = stops => {
      const c = document.createElement("canvas"); c.width = c.height = 48;
      const g = c.getContext("2d"), gr = g.createRadialGradient(24, 24, 0, 24, 24, 24);
      stops.forEach(([o, col]) => gr.addColorStop(o, col));
      g.fillStyle = gr; g.fillRect(0, 0, 48, 48);
      return c;
    };
    const HOT = sprite([[0, "rgba(255,250,235,1)"], [.3, "rgba(255,210,140,.8)"], [.7, "rgba(255,120,50,.25)"], [1, "rgba(255,60,30,0)"]]);
    const FIRE = sprite([[0, "rgba(255,150,80,.85)"], [.45, "rgba(240,50,30,.35)"], [1, "rgba(180,20,10,0)"]]);
    const parts = [];
    let lx = null, ly = null, raf = 0, last = 0;
    const tick = now => {
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = "lighter";
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .94; p.vy = p.vy * .94 + 30 * dt;
        const k = p.life / p.max;
        if (k >= 1) { parts.splice(i, 1); continue; }
        const s = p.s * (.6 + k * 1.3);
        ctx.globalAlpha = (1 - k) * .55;
        ctx.drawImage(k < .3 ? HOT : FIRE, p.x - s / 2, p.y - s / 2, s, s);
      }
      if (parts.length) raf = requestAnimationFrame(tick);
      else { raf = 0; last = 0; ctx.clearRect(0, 0, innerWidth, innerHeight); }
    };
    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const x = e.clientX, y = e.clientY;
      if (lx === null) { lx = x; ly = y; }
      const dx = x - lx, dy = y - ly, d = Math.hypot(dx, dy);
      const n = Math.min(3, Math.floor(d / 10));
      for (let i = 0; i < n; i++) {
        const t = i / n;
        parts.push({ x: lx + dx * t + (Math.random() - .5) * 3, y: ly + dy * t + (Math.random() - .5) * 3,
          vx: -dx / d * 26 + (Math.random() - .5) * 16, vy: -dy / d * 26 + (Math.random() - .5) * 16,
          life: 0, max: .28 + Math.random() * .22, s: 5 + Math.random() * 6 });
      }
      if (parts.length > 70) parts.splice(0, parts.length - 70);
      lx = x; ly = y;
      if (!raf && parts.length) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.addEventListener("pointerleave", () => { lx = ly = null; });
  })();

  /* ---------- animated panel borders only run while visible ---------- */
  if ("IntersectionObserver" in window) {
    const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("is-live", e.isIntersecting)));
    $$(".gborder").forEach(el => live.observe(el));
  }

  /* ---------- go ---------- */
  $$("[data-reveal]:not([data-reveal-manual])").forEach(reveal);
  onScroll();
})();
