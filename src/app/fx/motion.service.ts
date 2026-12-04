import { Injectable } from '@angular/core';

interface Star {
  x: number;
  y: number;
  r: number;
  d: number;
  t: number;
  s: number;
  c: string;
}

type SectionEl = HTMLElement & { __sp?: string; __lit?: string };

/** Starfield canvas, per-section light beams and scroll progress, and the sticky project counter. */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private started = false;

  init(): void {
    if (this.started) return;
    this.started = true;
    this.starfieldAndBeams();
    this.projectCounter();
  }

  private starfieldAndBeams(): void {
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const cv = document.getElementById('stars') as HTMLCanvasElement | null;
    if (cv && cv.getContext) {
      const ctx = cv.getContext('2d')!;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let W = 0;
      let H = 0;
      let st: Star[] = [];
      const size = () => {
        W = innerWidth;
        H = innerHeight;
        cv.width = W * dpr;
        cv.height = H * dpr;
        cv.style.width = W + 'px';
        cv.style.height = H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.round((W * H) / 22000);
        st = [];
        for (let i = 0; i < n; i++) {
          const d = Math.random();
          st.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: 0.4 + d * 1.3,
            d: 0.05 + d * 0.35,
            t: Math.random() * 6.28,
            s: 0.5 + Math.random() * 1.5,
            c: Math.random() < 0.18 ? '196,181,253' : '255,255,255',
          });
        }
      };
      let lastT = 0;
      let scrolling = false;
      let scEnd: ReturnType<typeof setTimeout> | undefined;
      addEventListener(
        'scroll',
        () => {
          scrolling = true;
          clearTimeout(scEnd);
          scEnd = setTimeout(() => {
            scrolling = false;
          }, 200);
        },
        { passive: true },
      );
      const draw = (t: number) => {
        if (document.hidden || scrolling) {
          requestAnimationFrame(draw);
          return;
        }
        if (t - lastT < 100) {
          requestAnimationFrame(draw);
          return;
        }
        lastT = t;
        ctx.clearRect(0, 0, W, H);
        const o = window.scrollY;
        for (const a of st) {
          const y = (((a.y - o * a.d) % H) + H) % H;
          const al = reduce ? 0.6 : 0.35 + 0.45 * Math.sin((t / 1000) * a.s + a.t);
          ctx.fillStyle = 'rgba(' + a.c + ',' + Math.max(0.08, al) + ')';
          ctx.beginPath();
          ctx.arc(a.x, y, a.r, 0, 6.283);
          ctx.fill();
        }
        if (!reduce) requestAnimationFrame(draw);
      };
      size();
      addEventListener('resize', size);
      requestAnimationFrame(draw);
    }

    const secs = Array.from(document.querySelectorAll<SectionEl>('.section'));
    secs.forEach((sec, i) => {
      const fx = document.createElement('div');
      fx.className = 'fx fx' + (i % 3);
      fx.setAttribute('aria-hidden', 'true');
      fx.innerHTML = '<i class="orb o1"></i><i class="orb o2"></i>';
      sec.insertBefore(fx, sec.firstChild);
    });
    const upd = () => {
      const vh = innerHeight;
      secs.forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        let p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        p = Math.max(-1, Math.min(1, p));
        const sp = p.toFixed(2);
        const lit = (1 - Math.min(1, Math.abs(p))).toFixed(2);
        if (sec.__sp === sp && sec.__lit === lit) return;
        sec.__sp = sp;
        sec.__lit = lit;
        sec.style.setProperty('--sp', sp);
        sec.style.setProperty('--lit', lit);
      });
    };
    let tk = false;
    const rq = () => {
      if (!tk) {
        tk = true;
        requestAnimationFrame(() => {
          tk = false;
          upd();
        });
      }
    };
    addEventListener('scroll', rq, { passive: true });
    addEventListener('resize', rq);
    upd();
  }

  /** Big counter beside the project list that follows the card nearest the middle of the viewport. */
  private projectCounter(): void {
    const idx = document.getElementById('wIdx');
    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-work-index]'));
    if (!idx || !cards.length) return;
    let cur = 0;
    let tk = false;
    const pick = () => {
      tk = false;
      const mid = innerHeight * 0.45;
      let best = 0;
      let bd = 1e9;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        let d = Math.abs(r.top + r.height / 2 - mid);
        if (r.top < mid && r.bottom > mid) d = -1;
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      if (best !== cur) {
        const dir = best > cur ? 1 : -1;
        cur = best;
        idx.style.setProperty('--counter-direction', String(dir));
        idx.textContent = ('0' + (best + 1)).slice(-2) + '.';
        idx.classList.remove('roll');
        void idx.offsetWidth;
        idx.classList.add('roll');
      }
    };
    addEventListener(
      'scroll',
      () => {
        if (!tk) {
          tk = true;
          requestAnimationFrame(pick);
        }
      },
      { passive: true },
    );
    pick();
  }
}
