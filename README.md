# JVA Startup Product Expo 2026

Event site for the Japan's Venture Academy 8th Cohort Product Expo: Tue, Dec 15, 2026, 18:30–21:00 JST at Sakura Deeptech Shibuya.

Plain static HTML, CSS and JavaScript. There is no build step and no dependencies.

```
index.html            home: hero + countdown, bootcamp story (rocket flight), supported by,
                      sponsors, mentor/lecturer thanks, FAQ
schedule.html         calendar timeline + speakers & judges
venue.html            venue details, map, add-to-calendar
teams.html            cohort teams (grid + details), photo strip, past cohorts, startup booth
assets/css/style.css  JVA brand tokens, layout, animations
assets/js/main.js     behaviour + editable content (schedule, speakers, mentors, FAQ)
assets/js/fx.js       home only: About flight scene
assets/img/           JVA logo, Shibuya City / Shibuya Startup Support logos, favicons
```

## Editing content

Most event data lives at the top of `assets/js/main.js`:

| What | Where |
| --- | --- |
| Luma URL, start and end time, contact emails, venue | `CONFIG` |
| Calendar timeline sessions, colours and time range | `SCHEDULE`, `CATEGORIES`, `TIMELINE` |
| Speaker and judge carousel | `SPEAKERS` |
| Mentor / lecturer thank-you marquee | `MENTORS`, `LECTURERS` |
| FAQ (two columns) | `FAQ` |
| Cohort Teams page: this year's teams, past cohorts, photo strip | `COHORT`, `TEAMS`, `PAST_COHORTS`, `GALLERY` |

Cohort Teams photos live in `assets/img/cohort/`: `teams/` (one landscape group photo per team), `past/` (one group photo per past cohort) and `gallery/` (event photos for the scrolling strip, 8 or more). Paths in `main.js` are relative to that folder. Resize to about 1200px wide (720px for `gallery/`) before adding. Product names and pitches show as redacted bars until `CONFIG.eventStart`, but they are readable in `main.js`, so add anything that must stay secret on the day.

Text lives in the HTML files:
- Hero and bootcamp story: `index.html`. Each station in the About section is an `<article class="hud__card" data-world="...">`. `data-world` picks the 3D world drawn behind it: `globe`, `ringed`, `network`, `station`, `galaxy` or `star`.
- Page intros: the sub-pages.

The navigation, the footer and the Register link (`https://luma.com/rqb2cl1r?tk=0NfTob`) are repeated in all four HTML files. If you change one, change all four.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy (GitHub Pages)

Settings → Pages → Deploy from a branch → pick the branch and `/ (root)`. The `.nojekyll` file makes Pages serve the files as they are.

## Performance notes

The animated background is a small WebGL shader. It renders at 35% resolution, about 30 fps, and CSS scales it up.

To keep scrolling smooth:
- There are no backdrop blurs or blur filters over it.
- The animated panel borders only run while on screen.
- Off-screen sections use `content-visibility: auto`.
