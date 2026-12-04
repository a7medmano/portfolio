Built: Nov 2026

# Ahmed Ali, portfolio (Angular)

The personal portfolio of Ahmed Ali, an Angular frontend developer in Cairo working in Angular, TypeScript
and .NET. One page, two languages (English and Arabic). This is the same site as the plain
HTML/CSS/JS version, rebuilt as an Angular app with a real build. The design, copy, motion and
behaviour are unchanged.

## Stack

| Part | What it is |
| --- | --- |
| Framework | Angular 22, standalone components, no NgModules, zoneless |
| Routing | One route, hash location strategy (`/#/`), so any static host works with no rewrites |
| Language | TypeScript (strict), signals for state |
| Styles | One global stylesheet, `src/styles.css`, unchanged from the original (custom properties, RTL rules, breakpoints) |
| 3D | three.js 0.169 as a normal npm dependency, loaded lazily (see "Switched-off parts") |
| Fonts | Bricolage Grotesque, Archivo, Almarai, Mrs Saint Delafield, from Google Fonts at runtime |
| Backend | None. No API, no env vars. The contact form opens the visitor's mail app (`mailto:`) |

## Run it locally

Needs Node 22.22+ (or 24.15+) and npm.

```bash
npm install
npm start          # dev server on http://localhost:4200
```

## Build

```bash
npm run build      # output: dist/ahmed-portfolio/browser
```

The build output is plain static files. `baseHref` is `./`, so it also works from a sub-folder.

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
      i18n.directives.ts   data-ar / data-ar-aria / data-ar-alt: English/Arabic swap
      split-head.ts        letter-by-letter headings (English only)
      pshot.ts             project cover hover scroll preview
    services/
      lang.service.ts      language signal, <html lang/dir>, document title
      project-dialog.service.ts
    fx/
      chrome.service.ts    header, menu, reveal on scroll, nav highlight, cursor, dock, hero video
      motion.service.ts    starfield, section light beams, sticky project counter
    three/
      figure3d.ts          3D slot in the assistant launcher
      about3d.ts           3D slot in the About portrait
    data/
      projects.data.ts     the nine project cards and their detail dialogs (en + ar)
      testimonials.data.ts real quotes, verbatim
      assistant.data.ts    answers for the keyword assistant
public/
  assets/                  img, video, models, CV pdf, site.webmanifest (served as /assets/...)
  robots.txt
  _source/                 originals behind the favicons and the share image
```

## Where the content comes from

Everything is static and hand-written. Nothing is fetched at runtime apart from Google Fonts.

- Page copy: `src/app/sections/*.html`. English is the markup, Arabic is in `data-ar` attributes beside it.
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
