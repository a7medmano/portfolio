import { Injectable } from '@angular/core';

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

type SectionEl = HTMLElement & { __sp?: string; __lit?: string };

/**
 * Scroll-linked motion, driven by GSAP ScrollTrigger. Each trigger maps a scroll range to a 0..1
 * progress and writes the same CSS custom properties the stylesheet already reads (--hd, --exit,
 * --pi, --line, --py, --sp, --lit), so the look is unchanged and only the engine is new. GSAP is
 * loaded as its own chunk, so it stays out of the initial bundle.
 */
@Injectable({ providedIn: 'root' })
export class GsapService {
  private started = false;

  async init(): Promise<void> {
    if (this.started) return;
    this.started = true;
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    gsap.registerPlugin(ScrollTrigger);
    this.hero(ScrollTrigger);
    this.about(ScrollTrigger);
    this.timeline(ScrollTrigger);
    this.sections(ScrollTrigger);
    ScrollTrigger.refresh();
  }

  /** Hero card drifts down by up to a quarter of its height while it scrolls away. */
  private hero(st: typeof import('gsap/ScrollTrigger').ScrollTrigger): void {
    const hero = document.querySelector<HTMLElement>('.hero-card');
    if (!hero) return;
    const set = (p: number) =>
      hero.style.setProperty('--hd', (clamp01(p) * hero.offsetHeight * 0.25).toFixed(2) + 'px');
    st.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      onRefresh: (s) => set(s.progress),
      onUpdate: (s) => set(s.progress),
    });
  }

  /** About: the section fades out as it leaves, the portrait reveals as it arrives and drifts. */
  private about(st: typeof import('gsap/ScrollTrigger').ScrollTrigger): void {
    const about = document.querySelector<HTMLElement>('.about');
    const portrait = document.querySelector<HTMLElement>('.portrait');
    const img = document.querySelector<HTMLElement>('.portrait img');
    if (about) {
      st.create({
        trigger: about,
        start: 'bottom 58%',
        end: 'bottom -7%',
        onRefresh: (s) => about.style.setProperty('--exit', s.progress.toFixed(3)),
        onUpdate: (s) => about.style.setProperty('--exit', s.progress.toFixed(3)),
      });
    }
    if (portrait) {
      st.create({
        trigger: portrait,
        start: 'top 90%',
        end: 'top 43%',
        onRefresh: (s) =>
          portrait.style.setProperty('--pi', ((1 - s.progress) * 49).toFixed(2) + '%'),
        onUpdate: (s) =>
          portrait.style.setProperty('--pi', ((1 - s.progress) * 49).toFixed(2) + '%'),
      });
      if (img) {
        const py = (progress: number) => {
          const k = (innerHeight + portrait.offsetHeight) / innerHeight;
          img.style.setProperty('--py', -(k * (0.5 - progress)) * 40 - 20 + 'px');
        };
        st.create({
          trigger: portrait,
          start: 'top bottom',
          end: 'bottom top',
          onRefresh: (s) => py(s.progress),
          onUpdate: (s) => py(s.progress),
        });
      }
    }
  }

  /** The line along the experience timeline draws as the list scrolls through. */
  private timeline(st: typeof import('gsap/ScrollTrigger').ScrollTrigger): void {
    const tl = document.querySelector<HTMLElement>('.timeline');
    if (!tl) return;
    const set = (p: number) => tl.style.setProperty('--line', p.toFixed(3));
    st.create({
      trigger: tl,
      start: 'top 72%',
      end: () => 'top ' + (innerHeight * 0.56 - tl.offsetHeight) + 'px',
      onRefresh: (s) => set(s.progress),
      onUpdate: (s) => set(s.progress),
    });
  }

  /** Light beams: every section gets --sp (-1..1, position) and --lit (1 at the middle). */
  private sections(st: typeof import('gsap/ScrollTrigger').ScrollTrigger): void {
    document.querySelectorAll<SectionEl>('.section').forEach((sec) => {
      const set = (progress: number) => {
        const p = Math.max(-1, Math.min(1, 1 - 2 * progress));
        const sp = p.toFixed(2);
        const lit = (1 - Math.min(1, Math.abs(p))).toFixed(2);
        if (sec.__sp === sp && sec.__lit === lit) return;
        sec.__sp = sp;
        sec.__lit = lit;
        sec.style.setProperty('--sp', sp);
        sec.style.setProperty('--lit', lit);
      };
      st.create({
        trigger: sec,
        start: 'top bottom',
        end: 'bottom top',
        onRefresh: (s) => set(s.progress),
        onUpdate: (s) => set(s.progress),
      });
    });
  }
}
