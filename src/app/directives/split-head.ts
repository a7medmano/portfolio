import { isPlatformServer } from '@angular/common';
import {
  Directive,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  effect,
  inject,
  input,
} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LangService } from '../services/lang.service';

let revealIo: IntersectionObserver | null = null;
function reveal(): IntersectionObserver {
  return (revealIo ??= new IntersectionObserver(
    (es) =>
      es.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add('in');
          revealIo?.unobserve(x.target);
        }
      }),
    { rootMargin: '160px 0px 0px 0px', threshold: 0 },
  ));
}

/**
 * Section headings. In English each letter is wrapped in a span so it can animate in one by one;
 * in Arabic the heading is plain text (splitting letters would break the joined script).
 */
@Directive({ selector: 'h2[splitHead]' })
export class SplitHead {
  /** ngx-translate key of the heading copy. */
  readonly splitHead = input.required<string>();

  constructor() {
    const h = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const lang = inject(LangService);
    const translate = inject(TranslateService);
    const server = isPlatformServer(inject(PLATFORM_ID));
    let ready = false;
    afterNextRender(() => {
      ready = true;
      this.render(h, lang.lang(), translate.instant(this.splitHead()));
    });
    effect(() => {
      const l = lang.lang();
      const html = translate.instant(this.splitHead());
      if (!ready) {
        // Server pass: plain heading text for crawlers. The browser keeps it until the first render.
        if (server) h.innerHTML = html;
        return;
      }
      this.render(h, l, html);
    });
  }

  private render(h: HTMLElement, l: 'en' | 'ar', html: string): void {
    if (h.querySelector('.ch')) h.classList.remove('split');
    if (l === 'ar') {
      h.innerHTML = html;
      h.classList.remove('split');
      h.removeAttribute('aria-label');
      return;
    }
    h.innerHTML = html;
    const txt = h.innerHTML
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();
    let i = 0;
    let out = '';
    let hl = false;
    h.innerHTML.split(/(<br\/?>|<span class="hl">|<\/span>)/).forEach((part) => {
      if (/^<br/.test(part)) {
        out += part;
        return;
      }
      if (part === '<span class="hl">') {
        hl = true;
        return;
      }
      if (part === '</span>') {
        hl = false;
        return;
      }
      part
        .replace(/&amp;/g, '&')
        .split(' ')
        .forEach((w, wi) => {
          if (wi) out += '<span class="sp"></span>';
          if (!w) return;
          out += '<span class="w">';
          w.split('').forEach((c) => {
            out +=
              '<span class="ch' +
              (hl ? ' hl' : '') +
              '" style="--i:' +
              i++ +
              '">' +
              (c === '&' ? '&amp;' : c) +
              '</span>';
          });
          out += '</span>';
        });
    });
    h.setAttribute('aria-label', txt);
    h.innerHTML = out;
    h.classList.add('split');
    if (h.closest('.reveal.in') || h.classList.contains('in')) {
      requestAnimationFrame(() => h.classList.add('in'));
    }
    // re-arm the reveal for the freshly split heading
    h.classList.remove('in');
    reveal().observe(h);
  }
}
