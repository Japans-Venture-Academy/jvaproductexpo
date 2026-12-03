# JVA Startup Bootcamp 2026

Site for the Japan's Venture Academy Startup Bootcamp (8th Cohort) and its finale, the Product Expo: Tue, Dec 15, 2026, doors 18:45, program 19:00–21:00 JST at Sakura Deeptech Shibuya.

Plain static HTML, CSS and JavaScript. There is no build step and no dependencies.

```
index.html            home: Startup Bootcamp hero (planet "oo" title) with the Product Expo card
                      and countdown, bootcamp story (rocket flight), supported by, sponsors,
                      mentor/lecturer thanks, FAQ
expo.html             Product Expo landing: hero + countdown, the night at a glance, expo FAQ
schedule.html         calendar timeline + judges
venue.html            venue details, map, add-to-calendar
teams.html            cohort teams (one card per startup) + startup booth
assets/css/style.css  JVA brand tokens, layout, animations
assets/js/main.js     behaviour + editable content (schedule, teams, judges, mentors, FAQ)
assets/js/fx.js       home only: hero title planets + rocket, About flight scene
assets/img/           JVA logo, Shibuya City / Shibuya Startup Support logos, favicons
```

## Editing content

Most event data lives at the top of `assets/js/main.js`:

| What | Where |
| --- | --- |
| Luma URL, start and end time, contact emails, venue; the Apply link and labels the Register buttons switch to after the event | `CONFIG` |
| Calendar timeline sessions, colours and time range | `SCHEDULE`, `CATEGORIES`, `TIMELINE` |
| Cohort teams cards: startup name, optional Japanese name (`ja`), one-liner, team name and members. Cards are numbered TEAM_01, TEAM_02, ... in this order | `TEAMS` |
| Judges carousel | `JUDGES` |
| Mentor / lecturer thank-you marquee | `MENTORS`, `LECTURERS` |
| FAQ: "The Bootcamp" and "The Product Expo" groups. An answer is text, or `{ intro, steps, cta }` for a numbered list. `expo.html` lists only the group named in its `data-faq-group` | `FAQ` |

Text lives in the HTML files:
- Hero and bootcamp story: `index.html`. Each station in the About section is an `<article class="hud__card" data-world="...">`. `data-world` picks the 3D world drawn behind it: `globe`, `ringed`, `network`, `station`, `galaxy` or `star`.
- Product Expo landing: `expo.html`.
- Page intros: the sub-pages.

The hero title in `index.html` is the plain word "Bootcamp". `assets/js/fx.js` measures its two "o"s as the font renders them and draws two planets over them, with a rocket hopping from one to the other, once on load and then every few minutes (`REPEAT`). Visitors who ask for reduced motion only see the letters.

The navigation (with the Bootcamp and Product Expo menus, which open on hover), the footer and the Register link (`https://luma.com/rqb2cl1r?tk=0NfTob`) are repeated in all five HTML files. If you change one, change all five.

CSS and JS URLs carry a content hash (`style.css?v=...`, the first 8 characters of the file's MD5) so browsers don't pair new HTML with a cached file. When you change `style.css`, `main.js` or `fx.js`, update its `?v=` in every HTML file, e.g. with `md5sum assets/css/style.css | cut -c1-8`.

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
