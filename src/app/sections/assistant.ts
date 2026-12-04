import { TranslatePipe } from '@ngx-translate/core';
import { Tx } from '../directives/tx';
import {
  ApplicationRef,
  Component,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import {
  AR_Q,
  CHIPS,
  CHIPS_AR,
  FALLBACK,
  FB_AR,
  HI_AR,
  HI_EN,
  KB,
  KB_AR,
} from '../data/assistant.data';
import { LangService } from '../services/lang.service';

interface Msg {
  who: 'me' | 'bot';
  text: string;
}

/** The small question-answering panel. A keyword list, not a language model: no service is called. */
@Component({
  selector: 'div[app-assistant]',
  imports: [Tx, TranslatePipe],
  templateUrl: './assistant.html',
})
export class Assistant {
  protected readonly lang = inject(LangService);
  private readonly app = inject(ApplicationRef);
  private readonly btn = viewChild.required<ElementRef<HTMLButtonElement>>('btn');
  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');
  private readonly msgsEl = viewChild.required<ElementRef<HTMLElement>>('msgsEl');

  protected readonly isOpen = signal(false);
  protected readonly msgs = signal<Msg[]>([]);
  protected readonly chips = signal<string[]>(CHIPS);
  private first = true;
  private lastLang = this.lang.lang();

  constructor() {
    afterNextRender(() => {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isOpen()) this.toggle(false);
      });
    });
    // on a language change: new chips, cleared chat, and a fresh greeting if the panel is open
    effect(() => {
      const l = this.lang.lang();
      untracked(() => {
        if (l === this.lastLang) return;
        this.lastLang = l;
        this.relang();
      });
    });
  }

  protected isAr(): boolean {
    return this.lang.lang() === 'ar';
  }

  protected placeholder(): string {
    return this.isAr() ? 'اسأل عن شغل أحمد' : "Ask about Ahmed's work";
  }

  private relang(): void {
    const a = this.lang.lang() === 'ar';
    this.chips.set(a ? CHIPS_AR : CHIPS);
    this.msgs.set([]);
    this.first = true;
    if (this.isOpen()) {
      this.first = false;
      this.add(a ? HI_AR : HI_EN, 'bot');
    }
  }

  private add(text: string, who: 'me' | 'bot'): void {
    this.msgs.update((m) => [...m, { who, text }]);
    setTimeout(() => {
      const el = this.msgsEl().nativeElement;
      el.scrollTop = el.scrollHeight;
    });
  }

  private answer(q: string): string {
    const s = q.toLowerCase();
    if (document.documentElement.lang === 'ar') {
      const qq = AR_Q[q] || s;
      let bn = 0;
      let ba = FB_AR;
      KB_AR.forEach((e) => {
        let n = 0;
        e[0].split('|').forEach((w) => {
          if (qq.indexOf(w) > -1) n++;
        });
        if (n > bn) {
          bn = n;
          ba = e[1];
        }
      });
      return ba;
    }
    let best: (typeof KB)[number] | null = null;
    let score = 0;
    KB.forEach((e) => {
      let n = 0;
      e.k.forEach((w) => {
        if (s.indexOf(w) > -1) n++;
      });
      if (n > score) {
        score = n;
        best = e;
      }
    });
    return best ? (best as (typeof KB)[number]).a : FALLBACK;
  }

  protected ask(q: string): void {
    this.add(q, 'me');
    setTimeout(() => this.add(this.answer(q), 'bot'), 250);
  }

  protected toggle(open: boolean): void {
    const btn = this.btn().nativeElement;
    this.isOpen.set(open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close site assistant' : 'Open site assistant');
    if (open && this.first) {
      this.first = false;
      this.add(document.documentElement.lang === 'ar' ? HI_AR : HI_EN, 'bot');
    }
    if (open) {
      this.app.tick();
      this.input().nativeElement.focus();
    }
  }

  protected close(): void {
    this.toggle(false);
    this.btn().nativeElement.focus();
  }

  protected submit(e: Event, input: HTMLInputElement): void {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    input.value = '';
    this.ask(v);
  }
}
