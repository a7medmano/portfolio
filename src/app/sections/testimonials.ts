import { TranslatePipe } from '@ngx-translate/core';
import { Tx } from '../directives/tx';
import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { SplitHead } from '../directives/split-head';
import { TESTIMONIALS } from '../data/testimonials.data';
import { LangService } from '../services/lang.service';

type Star = 'on' | 'half' | 'off';

interface Card {
  name: string;
  role: string;
  quote: string;
  initial: string;
  stars: number;
  starCells: Star[];
  long: boolean;
  dup: boolean;
}

function toCard(t: (typeof TESTIMONIALS)[number], dup: boolean): Card {
  const stars = t.stars === 0 ? 0 : t.stars || 5;
  const starCells: Star[] = [];
  for (let i = 0; i < 5; i++) starCells.push(i < stars ? (i + 1 > stars ? 'half' : 'on') : 'off');
  return {
    name: t.name,
    role: t.role || '',
    quote: t.quote,
    initial: t.name.charAt(0).toUpperCase(),
    stars,
    starCells,
    long: t.quote.length > 220,
    dup,
  };
}

/** Testimonial slider: auto-scrolls, pauses on hover, drag to scroll, long quotes clamp to "See more". */
@Component({
  selector: 'section[app-testimonials]',
  imports: [SplitHead, Tx, TranslatePipe],
  templateUrl: './testimonials.html',
})
export class Testimonials {
  private readonly lang = inject(LangService);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  protected readonly cluster = TESTIMONIALS.slice(0, 4).map((t) => ({
    initial: t.name.charAt(0).toUpperCase(),
  }));
  protected readonly cards: Card[] = [
    ...TESTIMONIALS.map((t) => toCard(t, false)),
    // with more than three quotes the strip loops, so the set is repeated once (hidden from screen readers)
    ...(TESTIMONIALS.length > 3 ? TESTIMONIALS.map((t) => toCard(t, true)) : []),
  ];
  /** Per card: true while the quote is clamped ("See more" shown). */
  protected readonly open = signal<boolean[]>(this.cards.map(() => true));

  protected readonly count = computed(() => {
    const n = TESTIMONIALS.length;
    return this.lang.isAr()
      ? n + (n > 1 ? ' توصيات' : ' توصية')
      : n + ' recommendation' + (n > 1 ? 's' : '');
  });

  private paused = false;
  private hovered = false;

  constructor() {
    afterNextRender(() => {
      this.autoScroll();
      this.dragToScroll();
    });
  }

  protected moreLabel(o: boolean): string {
    return this.lang.isAr() ? (o ? 'المزيد' : 'أقل') : o ? 'See more' : 'See less';
  }

  protected toggleMore(i: number): void {
    this.open.update((a) => a.map((v, j) => (j === i ? !v : v)));
  }

  protected step(d: number): void {
    this.track().nativeElement.scrollBy({ left: d * 360, behavior: 'smooth' });
  }

  protected togglePause(btn: HTMLButtonElement): void {
    this.paused = !this.paused;
    btn.textContent = this.paused ? '\u25B6' : '\u275A\u275A';
    const ar = document.documentElement.lang === 'ar';
    btn.setAttribute(
      'aria-label',
      this.paused
        ? ar
          ? 'تشغيل حركة التوصيات'
          : 'Play testimonial motion'
        : ar
          ? 'إيقاف حركة التوصيات'
          : 'Pause testimonial motion',
    );
  }

  private autoScroll(): void {
    const track = this.track().nativeElement;
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    track.addEventListener('mouseenter', () => (this.hovered = true));
    track.addEventListener('mouseleave', () => (this.hovered = false));
    if (!(TESTIMONIALS.length > 3) || reduce) return;
    const tick = () => {
      if (!this.paused && !this.hovered) {
        track.scrollLeft += 0.6;
        if (track.scrollLeft >= track.scrollWidth / 2) track.scrollLeft -= track.scrollWidth / 2;
      }
      requestAnimationFrame(tick);
    };
    tick();
  }

  /** Drag-to-scroll with a mouse (grab / grabbing). Touch keeps native scrolling. */
  private dragToScroll(): void {
    const track = this.track().nativeElement;
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    let pid: number | null = null;
    let suppress = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (e.button !== 0) return;
      down = true;
      moved = false;
      suppress = false;
      startX = e.clientX;
      startLeft = track.scrollLeft;
      pid = e.pointerId;
    });
    track.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        track.classList.add('dragging');
        try {
          track.setPointerCapture(pid!);
        } catch {
          /* pointer already gone */
        }
      }
      if (!moved) return;
      const rtl = getComputedStyle(track).direction === 'rtl';
      track.scrollLeft = startLeft + (rtl ? dx : -dx);
      e.preventDefault();
    });
    const end = () => {
      if (!down) return;
      down = false;
      if (moved) {
        track.classList.remove('dragging');
        suppress = true;
        setTimeout(() => (suppress = false), 250);
      }
      moved = false;
    };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
    track.addEventListener('pointerleave', () => {
      if (down) end();
    });
    track.addEventListener(
      'click',
      (e) => {
        if (suppress) {
          e.preventDefault();
          e.stopPropagation();
          suppress = false;
        }
      },
      true,
    );
  }
}
