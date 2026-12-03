# JVA Startup Bootcamp 2026

Site for the Japan's Venture Academy Startup Bootcamp (8th Cohort) and its finale, the Product Expo: Tue, Dec 15, 2026, doors 18:45, program 19:00–21:00 JST at Sakura Deeptech Shibuya.

Plain static HTML, CSS and JavaScript. There is no build step and no dependencies.

```
index.html            home: Startup Bootcamp hero (planet "oo" title) with the Product Expo card
                      and countdown, bootcamp story (rocket flight), supported by, sponsors,
                      mentor/lecturer thanks, FAQ
expo.html             Product Expo: hero + countdown, then the night in order: schedule
                      (calendar timeline), cohort teams, judges, startup booths, venue
                      (map, add-to-calendar), expo FAQ
schedule.html         redirects to expo.html#schedule (keeps #judges etc.), for old links
teams.html            redirects to expo.html#teams (keeps #booth), for old links
venue.html            redirects to expo.html#venue, for old links
assets/css/style.css  JVA brand tokens, layout, animations
assets/js/main.js     behaviour + editable content (schedule, judges, mentors, FAQ)
assets/js/fx.js       home only: hero title planets + rocket, About flight scene
assets/img/           JVA logo, Shibuya City / Shibuya Startup Support logos, favicons
```

## Editing content

Most event data lives at the top of `assets/js/main.js`:

| What | Where |
| --- | --- |
| Luma URL, start and end time, contact emails, venue; the Apply link and labels the Register buttons switch to after the event | `CONFIG` |
| Calendar timeline sessions, colours and time range | `SCHEDULE`, `CATEGORIES`, `TIMELINE` |
| Judges carousel | `JUDGES` |
| Mentor / lecturer thank-you marquee | `MENTORS`, `LECTURERS` |
| FAQ: "The Bootcamp" and "The Product Expo" groups. An answer is text, or `{ intro, steps, cta }` for a numbered list. `expo.html` lists only the group named in its `data-faq-group` | `FAQ` |

Text lives in the HTML files:
- Hero and bootcamp story: `index.html`. Each station in the About section is an `<article class="hud__card" data-world="...">`. `data-world` picks the 3D world drawn behind it: `globe`, `ringed`, `network`, `station`, `galaxy` or `star`.
- Product Expo landing: `expo.html`.

The hero title in `index.html` is the plain word "Bootcamp". `assets/js/fx.js` measures its two "o"s as the font renders them and draws two planets over them, with a rocket hopping from one to the other, once on load and then every few minutes (`REPEAT`). Visitors who ask for reduced motion only see the letters.

The navigation (with the Bootcamp and Product Expo menus, which open on hover), the footer and the Register link (`https://luma.com/rqb2cl1r?tk=0NfTob`) are repeated in `index.html` and `expo.html`. If you change one, change both.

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
