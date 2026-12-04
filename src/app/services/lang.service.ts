import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type Lang = 'en' | 'ar';

/**
 * Language state. The site always opens in English and the header button is the only way to switch,
 * so nothing is persisted (a stale "lang" key from older builds is cleared).
 */
@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly doc = inject(DOCUMENT);
  private readonly translate = inject(TranslateService);

  readonly lang = signal<Lang>('en');
  /** True once the visitor has switched language at least once. */
  readonly touched = signal(false);

  constructor() {
    try {
      localStorage.removeItem('lang');
    } catch {
      /* storage unavailable */
    }
  }

  readonly isAr = computed(() => this.lang() === 'ar');

  toggle(): void {
    this.set(this.lang() === 'ar' ? 'en' : 'ar');
  }

  set(l: Lang): void {
    const root = this.doc.documentElement;
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    this.translate.use(l);
    this.doc.title = this.translate.instant('meta.title');
    try {
      localStorage.setItem('lang', l);
    } catch {
      /* storage unavailable */
    }
    this.touched.set(true);
    this.lang.set(l);
  }
}
