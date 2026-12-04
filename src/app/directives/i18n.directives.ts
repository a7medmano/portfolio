import { Directive, ElementRef, afterNextRender, effect, inject } from '@angular/core';
import { LangService } from '../services/lang.service';

/**
 * Swaps an element's inner HTML between its English markup and the Arabic copy held in `data-ar`.
 * The English markup is whatever the template rendered. Split-letter headings use SplitHead instead.
 */
@Directive({ selector: '[data-ar]:not([splitHead]),[arText]' })
export class ArText {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const lang = inject(LangService);
    let en: string | null = null;
    afterNextRender(() => {
      en = el.innerHTML;
    });
    effect(() => {
      const l = lang.lang();
      if (en === null) return;
      el.innerHTML = l === 'ar' ? (el.getAttribute('data-ar') ?? en) : en;
    });
  }
}

/** Same swap for aria-label, using `data-ar-aria`. */
@Directive({ selector: '[data-ar-aria],[arAria]' })
export class ArAria {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const lang = inject(LangService);
    let en: string | null = null;
    afterNextRender(() => {
      en = el.getAttribute('aria-label') ?? '';
    });
    effect(() => {
      const l = lang.lang();
      if (en === null) return;
      el.setAttribute('aria-label', l === 'ar' ? (el.getAttribute('data-ar-aria') ?? '') : en);
    });
  }
}

/** Same swap for the alt text of images, using `data-ar-alt`. */
@Directive({ selector: '[data-ar-alt],[arAlt]' })
export class ArAlt {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const lang = inject(LangService);
    let en: string | null = null;
    afterNextRender(() => {
      en = el.getAttribute('alt') ?? '';
    });
    effect(() => {
      const l = lang.lang();
      if (en === null) return;
      el.setAttribute('alt', l === 'ar' ? (el.getAttribute('data-ar-alt') ?? '') : en);
    });
  }
}
