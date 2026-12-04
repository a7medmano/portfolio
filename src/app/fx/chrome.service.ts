import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

const $ = <T extends HTMLElement = HTMLElement>(id: string): T | null =>
  document.getElementById(id) as T | null;
const all = <T extends HTMLElement = HTMLElement>(sel: string): T[] =>
  Array.from(document.querySelectorAll<T>(sel));
const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Page-level behaviour that is not tied to one component: sticky header state, mobile menu, reveal on
 * scroll, nav highlight, scroll-linked motion, custom cursor, magnet buttons, social dock, particles,
 * hero video and the about portrait. Ported 1:1 from the original main.js.
 */
@Injectable({ providedIn: 'root' })
export class ChromeService {
  private readonly doc = inject(DOCUMENT);
  private started = false;

  init(): void {
    if (this.started) return;
    this.started = true;
    const root = this.doc.documentElement;
    root.classList.add('js');
    this.anchors();
    this.headerAndMenu(root);
    this.reveal();
    this.navHighlight();
    $('year')!.textContent = String(new Date().getFullYear());
    this.fabAndPortrait();
    this.menuState(root);
    this.particles();
    this.dock();
    this.introAndMotion(root);
    this.loopsAndPortraitSwap();
    this.heroVideo();
    this.statCounters();
  }

  /** Hero stats count up once the entrance has settled. The markup keeps the real numbers, so no-JS, reduced motion and crawlers all see them. */
  private statCounters(): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = all('.hero .stats strong');
    const items = els
      .map((el) => ({ el, to: parseInt(el.textContent ?? '', 10) }))
      .filter((x) => Number.isFinite(x.to) && x.to > 0 && x.to < 1000);
    if (!items.length) return;
    items.forEach((x) => (x.el.textContent = '0'));
    const start = performance.now() + 750;
    const dur = 1100;
    const tick = (now: number): void => {
      const k = clamp01((now - start) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      for (const x of items) x.el.textContent = String(Math.round(x.to * e));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    // never leave a wrong number behind if the tab was hidden mid-count
    setTimeout(() => items.forEach((x) => (x.el.textContent = String(x.to))), 750 + dur + 400);
  }

  /**
   * In-page links (#services, #top ...) scroll to the section. With hash routing the URL hash belongs to
   * the router, so these are intercepted instead of being left to change the hash.
   */
  private anchors(): void {
    document.addEventListener(
      'click',
      (e) => {
        const a = (e.target as Element | null)?.closest?.(
          'a[href^="#"]',
        ) as HTMLAnchorElement | null;
        if (
          !a ||
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        const id = (a.getAttribute('href') ?? '').slice(1);
        if (!id || id.startsWith('/')) return;
        const t = document.getElementById(id);
        if (!t) return;
        e.preventDefault();
        t.scrollIntoView();
      },
      true,
    );
  }

  private headerAndMenu(root: HTMLElement): void {
    const header = $('siteHeader')!;
    let hSt = false;
    let formClear = false;
    const onScroll = () => {
      const n = window.scrollY > 10;
      if (n !== hSt) {
        hSt = n;
        header.classList.toggle('scrolled', n);
      }
      const f = document.querySelector('#contact form');
      if (f) {
        const r = f.getBoundingClientRect();
        const c = r.top < 96 && r.bottom > 0;
        if (c !== formClear) {
          formClear = c;
          root.classList.toggle('form-under-head', c);
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const btn = $('menuBtn')!;
    const nav = $('primaryNav')!;
    const close = () => {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Open menu');
    };
    btn.addEventListener('click', () => {
      const o = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(o));
      btn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', (e) => {
      if ((e.target as Element).closest('a')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  private reveal(): void {
    const els = all('.reveal');
    const step = (sel: string, ms: number) =>
      all(sel).forEach((el, i) => el.style.setProperty('--d', i * ms + 'ms'));
    step('.projects .project', 52);
    step('.services .service', 52);
    step('.timeline .tl', 52);
    all('.projects .project').forEach((e) => e.classList.add('rv-scale'));
    all('.contact .c-left,.contact .section-head,.stack .section-head').forEach((e) =>
      e.classList.add('rv-start'),
    );
    all('.contact form,.inquiry').forEach((e) => e.classList.add('rv-end'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((x) => {
            if (x.isIntersecting) {
              x.target.classList.add('in');
              io.unobserve(x.target);
            }
          }),
        { rootMargin: '160px 0px 0px 0px', threshold: 0 },
      );
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add('in'));
    }
  }

  private navHighlight(): void {
    const nav = $('primaryNav')!;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a'));
    const secs = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute('href')!));
    let secTop: number[] = [];
    let navTk = false;
    const calcTop = () => {
      secTop = secs.map((s) => (s ? s.offsetTop : 0));
    };
    const navUpd = () => {
      const y = window.scrollY + 120;
      let cur = -1;
      for (let i = 0; i < secTop.length; i++) if (secTop[i] <= y) cur = i;
      links.forEach((a, i) => a.classList.toggle('active', i === cur));
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!navTk) {
          navTk = true;
          requestAnimationFrame(() => {
            navTk = false;
            navUpd();
          });
        }
      },
      { passive: true },
    );
    window.addEventListener('resize', calcTop);
    window.addEventListener('load', calcTop);
    setTimeout(calcTop, 1500);
    calcTop();
  }

  private fabAndPortrait(): void {
    const fab = $('fabTop');
    if (fab) fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    const sc = () => {
      if (fab) fab.classList.toggle('show', window.scrollY > 500);
    };
    let scTk = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!scTk) {
          scTk = true;
          requestAnimationFrame(() => {
            scTk = false;
            sc();
          });
        }
      },
      { passive: true },
    );
    sc();
  }

  private menuState(root: HTMLElement): void {
    const mb = $('menuBtn')!;
    const nv = $('primaryNav')!;
    const sync = () => root.classList.toggle('menu-open', nv.classList.contains('is-open'));
    mb.addEventListener('click', () => setTimeout(sync, 0));
    nv.addEventListener('click', () => setTimeout(sync, 0));
    document.addEventListener('keydown', () => setTimeout(sync, 0));
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1280) {
        nv.classList.remove('is-open');
        sync();
      }
    });
  }

  private particles(): void {
    const pw = document.createElement('div');
    pw.className = 'particles';
    pw.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 18; i++) {
      const d = document.createElement('i');
      const z = 1.1 + Math.random() * 0.5;
      d.style.cssText =
        'left:' +
        (Math.random() * 100).toFixed(1) +
        '%;width:' +
        z.toFixed(1) +
        'px;height:' +
        z.toFixed(1) +
        'px;animation-duration:' +
        (14 + Math.random() * 18).toFixed(1) +
        's;animation-delay:-' +
        (Math.random() * 30).toFixed(1) +
        's;--dx:' +
        (Math.random() * 80 - 40).toFixed(0) +
        'px';
      pw.appendChild(d);
    }
    document.body.appendChild(pw);
  }

  /** Hero social icons magnify towards the pointer, like a dock. */
  private dock(): void {
    const dock = document.querySelector<HTMLElement>('.social');
    if (!dock || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const as = Array.from(dock.querySelectorAll<HTMLElement>('a'));
    dock.addEventListener('pointermove', (e) => {
      const cr = dock.getBoundingClientRect();
      const x = e.clientX - cr.left;
      as.forEach((a) => {
        const c = a.offsetLeft + a.offsetWidth / 2;
        const m = 1 + 0.58 * (1 - Math.max(0, Math.min(1, Math.abs(x - c) / 74)));
        a.style.setProperty('--m', m.toFixed(3));
      });
      dock.classList.add('pointed');
    });
    dock.addEventListener('pointerleave', () => {
      as.forEach((a) => a.style.setProperty('--m', '1'));
      dock.classList.remove('pointed');
    });
  }

  private introAndMotion(root: HTMLElement): void {
    const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    requestAnimationFrame(() => root.classList.add('intro'));
    const tlEl = document.querySelector<HTMLElement>('.timeline');
    if (tlEl) {
      const mk = document.createElement('i');
      mk.className = 'tl-marker';
      mk.setAttribute('aria-hidden', 'true');
      tlEl.appendChild(mk);
    }
    // hero drift, about fade, portrait reveal and the timeline line are scroll-linked: see GsapService
    if (fine && !reduce) {
      const cur = $('cursor')!;
      let cx = 0;
      let cy = 0;
      let px = 0;
      let py = 0;
      root.classList.add('has-cursor');
      let rafCur = 0;
      const loop = () => {
        cx += (px - cx) * 0.2;
        cy += (py - cy) * 0.2;
        cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
        if (Math.abs(px - cx) > 0.4 || Math.abs(py - cy) > 0.4)
          rafCur = requestAnimationFrame(loop);
        else rafCur = 0;
      };
      window.addEventListener(
        'mousemove',
        (e) => {
          px = e.clientX;
          py = e.clientY;
          cur.classList.add('on');
          if (!rafCur) rafCur = requestAnimationFrame(loop);
        },
        { passive: true },
      );
      document.addEventListener('mouseover', (e) => {
        cur.classList.toggle(
          'big',
          !!(e.target as Element).closest('a,button,input,textarea,.pshot'),
        );
      });
      all('.magnet,.btn,.totop,.lang-btn').forEach((m) => {
        m.addEventListener('mousemove', (e) => {
          const r = m.getBoundingClientRect();
          m.style.transform =
            'translate(' +
            (e.clientX - r.left - r.width / 2) * 0.24 +
            'px,' +
            (e.clientY - r.top - r.height / 2) * 0.36 +
            'px)';
        });
        m.addEventListener('mouseleave', () => {
          m.style.transform = '';
        });
      });
    }
  }

  /** About portrait swaps to the suit photo once it has loaded; looping animations pause off-screen. */
  private loopsAndPortraitSwap(): void {
    const pimg = document.querySelector<HTMLImageElement>('.portrait img');
    if (pimg) {
      const probe = new Image();
      probe.onload = () => {
        pimg.src = probe.src;
        if (probe.naturalWidth) {
          pimg.width = probe.naturalWidth;
          pimg.height = probe.naturalHeight;
        }
        pimg.style.objectPosition = 'center 18%';
      };
      probe.src = 'assets/img/ahmed-suit.webp';
    }
    const loops = all('.marquee,.band,.flower,.svc-star');
    if ('IntersectionObserver' in window) {
      const lo = new IntersectionObserver(
        (es) => es.forEach((x) => x.target.classList.toggle('inview', x.isIntersecting)),
        {
          rootMargin: '0px',
        },
      );
      loops.forEach((el) => lo.observe(el));
    } else {
      loops.forEach((el) => el.classList.add('inview'));
    }
  }

  /** Hero background video. One switch: false falls back to the still photo. */
  private heroVideo(): void {
    const HERO_VIDEO_ENABLED = true;
    const hero = document.querySelector<HTMLElement>('.hero');
    const v = document.querySelector<HTMLVideoElement>('.hero-video');
    if (!hero || !v) return;
    const off = () => {
      if (v.parentNode) v.parentNode.removeChild(v);
      hero.classList.remove('has-video');
      (window as unknown as Record<string, unknown>)['__heroVideo'] = 'off';
    };
    if (
      !HERO_VIDEO_ENABLED ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    )
      return off();
    hero.classList.add('has-video');
    // the muted attribute is only honoured at parse time, so set the property for autoplay to be allowed
    v.muted = true;
    const p = v.play();
    if (p && p.catch) p.catch(off);
    v.addEventListener('error', off, { once: true });
    (window as unknown as Record<string, unknown>)['__heroVideo'] = 'on';
  }
}
