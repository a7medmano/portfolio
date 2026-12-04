import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type Lang = 'en' | 'ar';

const TITLE: Record<Lang, string> = {
  en: 'Ahmed Ali | Angular Frontend Developer (Angular & .NET)',
  ar: 'أحمد علي | مطوّر واجهات أمامية Angular (Angular و .NET)',
};

/**
 * Language state. The site always opens in English and the header button is the only way to switch,
 * so nothing is persisted (a stale "lang" key from older builds is cleared).
 */
@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly doc = inject(DOCUMENT);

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

  isAr(): boolean {
    return this.lang() === 'ar';
  }

  toggle(): void {
    this.set(this.lang() === 'ar' ? 'en' : 'ar');
  }

  set(l: Lang): void {
    const root = this.doc.documentElement;
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    this.doc.title = TITLE[l];
    try {
      localStorage.setItem('lang', l);
    } catch {
      /* storage unavailable */
    }
    this.touched.set(true);
    this.lang.set(l);
  }
}
