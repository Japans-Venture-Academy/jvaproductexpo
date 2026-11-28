# JVA Startup Product Expo 2026

Event site for the Japan's Venture Academy 8th Cohort Product Expo: Tue, Dec 15, 2026, 18:30–21:00 JST at Sakura Deeptech Shibuya.

Plain static HTML, CSS and JavaScript. There is no build step and no dependencies.

```
index.html            page markup (all sections)
assets/css/style.css  JVA brand tokens, layout, animations
assets/js/main.js     behaviour + editable content (schedule, speakers, FAQ)
assets/img/           JVA logo, Shibuya City logo, favicons
```

## Editing content

Most event data lives at the top of `assets/js/main.js`:

| What | Where |
| --- | --- |
| Luma event id / URL, start and end time, contact emails, venue | `CONFIG` |
| Calendar timeline sessions, colours and time range | `SCHEDULE`, `CATEGORIES`, `TIMELINE` |
| Speaker and judge carousel | `SPEAKERS` |
| Mentor / lecturer thank-you marquee | `MENTORS`, `LECTURERS` |
| FAQ (two columns) | `FAQ` |

Copy for the hero, about, register and apply blocks is in `index.html`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy (GitHub Pages)

Settings → Pages → Deploy from a branch → pick the branch and `/ (root)`. The `.nojekyll` file makes Pages serve the files as they are.

## Features

- Intro preloader, fixed navigation with scroll-spy and a full-screen mobile menu
- Hero with live countdown, rotating word and Luma checkout button
- Sticky "about" story: stat cards change as you scroll on desktop, and stack on mobile
- Day-view calendar timeline with filterable session types, a live "now" line on the event night, and one-tap Google Calendar links per session or for the whole event
- Supported-by logos, embedded venue map, and an "add to calendar" menu (Google Calendar or .ics file)
- Two-row thank-you marquee for mentors and lecturers
- Speaker carousel with arrows, dots, swipe and autoplay
- Startup marquee, embedded Luma registration, next-cohort CTA, sponsor grid
- Two-column FAQ accordion, back-to-top button
- Respects `prefers-reduced-motion`
