Built: 2026

# Ahmed Ali, portfolio (Angular)

The personal portfolio of Ahmed Ali, an Angular frontend developer in Cairo working in Angular and
TypeScript. One page, two languages (English and Arabic). This is the same site as the plain
HTML/CSS/JS version, rebuilt as an Angular app with a real build. The design, copy, motion and
behaviour are unchanged.

Live: https://ahmed-ali-delta.vercel.app/

## Screenshots

Live demo: https://ahmed-ali-delta.vercel.app/

<p>
  <img src="docs/screenshots/desktop.webp" alt="portfolio on desktop" width="68%" />
  <img src="docs/screenshots/mobile.webp" alt="portfolio on a phone" width="22%" />
</p>

## Stack

| Part | What it is |
| --- | --- |
| Framework | Angular 22, standalone components, no NgModules, zoneless |
| Rendering | Prerendered at build time with `@angular/ssr` (static output, no server at request time), then hydrated in the browser |
| Routing | One route, hash location strategy (`/#/`) in the browser, so any static host works with no rewrites |
| Language | TypeScript (strict), signals for state (`signal`, `computed`, `effect`, `input`) |
| i18n | `@ngx-translate/core`. English and Arabic live in `src/app/i18n/en.json` and `ar.json`, bundled and loaded synchronously |
| Motion | GSAP ScrollTrigger for the scroll-linked effects (hero drift, about fade, portrait reveal, timeline line, section light beams), loaded as its own chunk. Reveal and letter animations stay in CSS |
| Styles | One global stylesheet, `src/styles.css`, unchanged from the original (custom properties, RTL rules, breakpoints) |
| 3D | three.js 0.169 as a normal npm dependency, loaded lazily (see "Switched-off parts") |
| Fonts | Bricolage Grotesque, Archivo, Almarai, Mrs Saint Delafield, from Google Fonts at runtime |
| Backend | None. No API, no env vars. The contact form opens the visitor's mail app (`mailto:`) |

## Run it locally

Needs Node 22.22+ (or 24.15+) and npm.

```bash
npm install
npm start          # dev server on http://localhost:4200
npm test           # unit tests (Vitest)
```

## Build

```bash
npm run build      # output: dist/ahmed-portfolio/browser
```

The build output is plain static files, with the page already rendered into `index.html` (headings, copy, meta tags and JSON-LD are in the HTML before any script runs). `baseHref` is `./`, so it also works from a sub-folder.

## Deploy

Publish `dist/ahmed-portfolio/browser` on any static host. No build-time settings, no rewrite
rules, no environment variables.

- **Vercel / Netlify / Cloudflare Pages**: build command `npm run build`, publish directory
  `dist/ahmed-portfolio/browser`.
- **surge.sh or any plain file host**: upload the contents of `dist/ahmed-portfolio/browser`.

## Folder structure

```
src/
  index.html               head tags (title, og, twitter, icons, manifest, fonts) and <app-root>
  styles.css               all styles, plus one rule that makes the Angular wrappers box-less
  main.ts                  bootstrap
  app/
    app.ts                 root component, a router outlet
    app.config.ts          router with hash location
    app.routes.ts          '' -> Home, anything else -> ''
    home.ts / home.html    the page: section order and host elements
    sections/              one component per section; .html holds the markup and copy
      header, hero, services, band, experience, projects, testimonials,
      cta, about, stack, contact, footer, project-dialog, assistant
    directives/
      tx.ts                [tx="key"]: fills an element from the translation files
      split-head.ts        letter-by-letter headings (English only)
      pshot.ts             project cover hover scroll preview
    services/
      lang.service.ts      language signal, <html lang/dir>, document title (via ngx-translate)
      project-dialog.service.ts
    fx/
      chrome.service.ts    header, menu, reveal on scroll, nav highlight, cursor, dock, hero video
      motion.service.ts    starfield canvas, sticky project counter
      gsap.service.ts      GSAP ScrollTrigger: scroll-linked CSS variables
    three/
      figure3d.ts          3D slot in the assistant launcher
      about3d.ts           3D slot in the About portrait
    i18n/
      en.json, ar.json     page copy, one object per section
      loader.ts            bundled translate loader
    data/
      projects.data.ts     the nine project cards and their detail dialogs (en + ar)
      testimonials.data.ts real quotes, verbatim
      assistant.data.ts    answers for the keyword assistant
public/
  assets/                  img, video, models, CV pdf, site.webmanifest (served as /assets/...)
  robots.txt, sitemap.xml
  _source/                 originals behind the favicons and the share image
```

## Where the content comes from

Everything is static and hand-written. Nothing is fetched at runtime apart from Google Fonts.

- Page copy: `src/app/i18n/en.json` and `ar.json`. The section templates hold only keys (`tx="hero.download_cv"`). Add a key to both files; a unit test fails if they drift apart.
- Projects and their detail text: `src/app/data/projects.data.ts`.
- Testimonials: `src/app/data/testimonials.data.ts`.
- Assistant answers: `src/app/data/assistant.data.ts`.
- Head tags (canonical, `og:*`, `twitter:*`): `src/index.html`. The canonical URL and the share image
  URL name the Vercel host in full; change them together when the domain changes.

## Switched-off parts

Same as the original, flagged in the code:

- `src/app/three/figure3d.ts` and `src/app/three/about3d.ts` each begin with an `ENABLED` flag, both
  `false`. The two 3D slots fall back to images until a textured model is ready. With the flag on,
  three.js and the model load lazily when the browser is idle. All four `.glb` files are in
  `public/assets/models/`.
- The assistant is a keyword matcher with a fixed answer list. It is not a language model and calls
  no service.
- Real: the nine project cards (each links to its live demo), the three testimonials (real quotes),
  the CV PDF, the photos, the 15 stack tiles and the counts (1 year, 7 clients, 9 projects).

## Differences from the plain HTML version

Nothing visible. These are the technical differences:

- Hash routing: in-page links (`#services`, `#contact`, ...) scroll to the section but no longer
  write `#services` into the address bar, because the hash belongs to the router.
- three.js comes from npm (pinned to 0.169.0, the version that was vendored) instead of a copied file.
- CSS is minified by the build.
- The `muted` hero video needs `video.muted = true` set in code under Angular, which is done.
- Some elements carry extra Angular marker attributes (for example `splithead`); they have no effect.

## SEO

`index.html` carries the title, description, canonical, Open Graph and Twitter tags, and a JSON-LD
`Person` + `WebSite` block (name, job title, city, GitHub and LinkedIn links, skills). Nothing in it is
invented: every value is on the page. `public/sitemap.xml` and `robots.txt` (which points to it) sit in
the site root. Change the host in `index.html`, `sitemap.xml` and `robots.txt` together when the
domain changes.

## Tests

`npm test` runs Vitest through `ng test`: translation files have identical keys, no stale role wording,
the language service switches `lang`/`dir`/title, and the `tx` directive follows the language.
