import { Directive, ElementRef, effect, inject, input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LangService } from '../services/lang.service';

/**
 * Fills an element with the translation for `tx` (an ngx-translate key). The copy is first-party markup
 * (spans, line breaks, inline SVG), so it is written as innerHTML rather than through the sanitiser.
 * It runs on the server too, so the prerendered page carries the English text.
 */
@Directive({ selector: '[tx]' })
export class Tx {
  readonly tx = input.required<string>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const translate = inject(TranslateService);
    const lang = inject(LangService);
    effect(() => {
      lang.lang();
      const html = translate.instant(this.tx());
      if (el.innerHTML !== html) el.innerHTML = html;
    });
  }
}
