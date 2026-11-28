/* JVA Startup Product Expo 2026 — site behaviour */
(() => {
  "use strict";

  /* ===================== EDIT ME ===================== */
  const CONFIG = {
    lumaEventId: "evt-78tbc6TWugMiJ98",                        // Luma > Manage event > More > Embed event
    lumaUrl: "https://luma.com/event/evt-78tbc6TWugMiJ98",
    eventStart: "2026-12-15T18:30:00+09:00",
    eventEnd: "2026-12-15T21:00:00+09:00",
    contactEmail: "japansventureacademy@gmail.com",
    sponsorEmail: "partnerships.jva@gmail.com",
    venue: "Sakura Deeptech Shibuya, Shibuya, Tokyo",
    rotatingWords: ["founders", "builders", "investors", "coaches", "students", "dreamers"]
  };

  const SCHEDULE = [
    { time: "18:30", title: "Registration", desc: "Doors open. Check in and grab a drink.", icon: "door" },
    { time: "18:45", title: "Event starts", desc: "Opening and the Fall 2026 cohort product showcase.", icon: "mic" },
    { time: "19:50", title: "Networking", desc: "Meet the founders, coaches, investors and guests.", icon: "people" },
    { time: "21:00", title: "Event ends", desc: "Final goodbyes. See you at the next launch.", icon: "flag" }
  ];

  const SPEAKERS = [
    { role: "Keynote speaker", tags: ["Keynote", "Opening"] },
    { role: "Judge", tags: ["Judging", "Founder"] },
    { role: "Judge", tags: ["Judging", "Investor"] },
    { role: "Judge", tags: ["Judging", "Coach"] }
  ];

  const FAQ = [
    { group: "General", items: [
      ["Who can attend?", "Students curious about building products, startup enthusiasts, founders, investors, and anyone who wants to see the next generation of entrepreneurs."],
      ["Do I need to register?", "Yes. Please register through the Luma form on this page so we can plan for the right number of guests."],
      ["What language is the event in?", "The event is hosted in English."]
    ]},
    { group: "On the day", items: [
      ["What time should I arrive?", "Registration opens at 18:30 and the program starts at 18:45. Networking begins at 19:50 if you can only make it later."],
      ["Are startups hiring?", "Yes. The Startup Booth runs from 18:30 to 21:00. Come find an internship or your next role."],
      ["How can my company sponsor or exhibit?", "Email the JVA partnerships team and we'll get back to you with the sponsor options."]
    ]}
  ];
  /* =================================================== */

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = matchMedia("(min-width: 1024px)");

  /* ---------- preloader ---------- */
  const preloader = $("#preloader");
  const t0 = performance.now();
  const hidePreloader = () => {
    if (!preloader || preloader.classList.contains("is-done")) return;
    const wait = Math.max(0, (reduceMotion ? 0 : 900) - (performance.now() - t0));
    setTimeout(() => {
      preloader.classList.add("is-done");
      document.body.classList.add("is-ready");
      $$("[data-reveal-manual]").forEach(el => el.classList.add("is-in"));
    }, wait);
  };
  if (document.readyState === "complete") hidePreloader(); else addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 3000);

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
  const spyIds = ["about", "schedule", "venue", "speakers", "startups", "apply", "faq"];
  const navLinks = $$(".nav__links a, .nav__mobile li a");
  const spySections = spyIds.map(id => document.getElementById(id)).filter(Boolean);
  const setActive = id => navLinks.forEach(a => {
    const on = a.getAttribute("href") === `#${id}`;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
  const spy = () => {
    const line = innerHeight * .35;
    let current = null;
    for (const s of spySections) { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) current = s.id; }
    setActive(current);
  };

  /* ---------- scroll-driven bits (one rAF loop) ---------- */
  const ribbon = $(".backdrop__ribbon"), hint = $(".scroll-hint"), totop = $("#totop");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      nav.classList.toggle("is-scrolled", y > 24);
      if (hint) hint.classList.toggle("is-hidden", y > 40);
      totop.classList.toggle("is-visible", y > innerHeight * .8);
      if (ribbon && !reduceMotion) ribbon.style.setProperty("--sp", (y / max).toFixed(4));
      spy();
      story();
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  totop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- reveal on scroll ---------- */
  const revealObs = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealObs.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: "0px 0px -6% 0px" }) : null;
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
  const cd = $("#countdown"), pad = n => String(n).padStart(2, "0");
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

  /* ---------- about: sticky story ---------- */
  const track = $("#about-track"), cards = $$("#about-cards .fcard"), bar = $("#about-progress");
  if (track) track.style.setProperty("--n", cards.length);
  let storyMode = null, lastIdx = -1;
  function story() {
    if (!track || !cards.length) return;
    const isDesk = desktop.matches;
    if (isDesk !== storyMode) {
      storyMode = isDesk; lastIdx = -1;
      cards.forEach(c => c.classList.remove("is-active", "is-past", "is-in"));
      if (!isDesk) cards.forEach((c, k) => { c.style.setProperty("--d", `${(k % 2) * .12}s`); reveal(c); });
    }
    if (!isDesk) return;
    const r = track.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    const idx = Math.min(cards.length - 1, Math.floor(p * cards.length));
    if (bar) bar.style.width = `${(p * 100).toFixed(1)}%`;
    if (idx === lastIdx) return;
    lastIdx = idx;
    cards.forEach((c, k) => { c.classList.toggle("is-active", k === idx); c.classList.toggle("is-past", k < idx); });
  }
  desktop.addEventListener("change", onScroll);

  /* ---------- schedule ---------- */
  const ICONS = {
    door: '<path d="M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M14 12h.01"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c2.8.3 5 2.7 5 5.8"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'
  };
  const floats = ["up-down", "down-up", "down-up", "up-down"];
  const sched = $("#sched");
  if (sched) {
    sched.innerHTML = SCHEDULE.map((s, i) => `
      <div class="scard-wrap" data-reveal="${i % 2 ? "right" : "left"}" style="--d:${(Math.floor(i / 2) * .12).toFixed(2)}s">
        <article class="scard gborder" data-float="${floats[i % floats.length]}" style="animation-delay:${i * .5}s">
          <span class="blob blob--tr" aria-hidden="true"></span>
          <div class="scard__top"><span class="scard__step">${pad(i + 1)} / ${pad(SCHEDULE.length)}</span>
            <span class="scard__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[s.icon] || ""}</svg></span></div>
          <p class="scard__time">${esc(s.time)}</p>
          <h3 class="scard__title">${esc(s.title)}</h3>
          <p class="scard__desc">${esc(s.desc)}</p>
        </article>
      </div>`).join("");
  }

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

  /* ---------- Luma embed ---------- */
  const luma = $("#luma");
  if (luma) {
    if (CONFIG.lumaEventId) {
      luma.innerHTML = `<iframe src="https://luma.com/embed/event/${encodeURIComponent(CONFIG.lumaEventId)}/simple" title="Register on Luma" allowfullscreen loading="lazy"></iframe>`;
    } else {
      luma.classList.add("is-empty");
      luma.innerHTML = `<p>Set <code>lumaEventId</code> in assets/js/main.js to embed the registration form.</p>`;
    }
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
    const stamp = iso => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const title = "JVA Startup Product Expo 2026";
    const details = `Japan's Venture Academy 8th Cohort Product Expo. Register: ${CONFIG.lumaUrl}`;
    const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${stamp(CONFIG.eventStart)}/${stamp(CONFIG.eventEnd)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(CONFIG.venue)}`;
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

  /* ---------- go ---------- */
  $$("[data-reveal]:not([data-reveal-manual])").forEach(reveal);
  onScroll();
})();
