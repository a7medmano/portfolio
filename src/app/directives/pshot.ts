import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Project cover hover preview: while the pointer is over a card, a tall screenshot scrolls inside the
 * cover. Same timing maths as the reference build (travel from image height, duration from travel).
 */
@Directive({ selector: 'a[pshot]' })
export class Pshot {
  constructor() {
    const shot = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => this.setup(shot));
  }

  private setup(shot: HTMLElement): void {
    const mq = window.matchMedia
      ? window.matchMedia(
          '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        )
      : null;
    const card = shot.closest<HTMLElement>('.project') ?? shot;
    let layer: HTMLElement | null = null;
    let img: HTMLImageElement | null = null;
    let on = false;
    let loaded = false;
    let failed = false;
    let raf1 = 0;
    let raf2 = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const clear = () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
    const measure = (): boolean => {
      if (!layer || !img || !img.naturalWidth) return false;
      const travel = Math.round(
        (layer.clientWidth * img.naturalHeight) / img.naturalWidth - layer.clientHeight,
      );
      if (travel < 8) return false;
      layer.style.setProperty('--preview-travel', '-' + travel + 'px');
      layer.style.setProperty(
        '--preview-down',
        Math.round(Math.min(900 + travel / 0.21, 11000)) + 'ms',
      );
      return true;
    };
    const start = () => {
      if (!on || !loaded || !mq || !mq.matches || !measure()) return;
      if (layer!.dataset['scrollPreview'] === 'returning') {
        layer!.dataset['scrollPreview'] = 'scrolling';
        return;
      }
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (on && layer) layer.dataset['scrollPreview'] = 'scrolling';
        });
      });
    };
    const settle = () => {
      if (layer && layer.dataset['scrollPreview'] === 'returning')
        layer.dataset['scrollPreview'] = 'ready';
    };
    const load = () => {
      if (!mq || !mq.matches || failed) return;
      if (!layer) {
        layer = document.createElement('span');
        layer.className = 'preview';
        layer.setAttribute('data-scroll-preview', 'idle');
        layer.setAttribute('aria-hidden', 'true');
        shot.appendChild(layer);
      }
      if (loaded) return start();
      if (img) return;
      img = new Image();
      img.alt = '';
      img.decoding = 'async';
      img.onload = () => {
        loaded = true;
        layer!.dataset['scrollPreview'] = 'ready';
        start();
      };
      img.onerror = () => {
        failed = true;
        if (layer) {
          layer.dataset['scrollPreview'] = 'idle';
          layer.remove();
        }
        layer = null;
      };
      img.addEventListener('transitionend', settle);
      layer.dataset['scrollPreview'] = 'loading';
      layer.appendChild(img);
      const base = shot.querySelector('img');
      img.src = base ? base.getAttribute('data-preview') || base.getAttribute('src') || '' : '';
    };
    const enter = (e?: PointerEvent) => {
      if (e && e.pointerType === 'touch') return;
      on = true;
      load();
    };
    const leave = () => {
      on = false;
      if (!layer || !img || layer.dataset['scrollPreview'] !== 'scrolling') return;
      clear();
      const tr = getComputedStyle(img).transform;
      const m = /matrix\(([^)]+)\)/.exec(tr);
      let y = 0;
      if (m) {
        const p = m[1].split(',');
        y = Math.abs(parseFloat(p[5] || '0'));
      }
      const up = y > 0 ? Math.round(Math.min(1250, Math.max(350, y / 0.78))) : 350;
      layer.style.setProperty('--preview-up', up + 'ms');
      layer.dataset['scrollPreview'] = 'returning';
      timer = setTimeout(settle, up + 160);
    };
    card.addEventListener('pointerenter', enter as EventListener);
    card.addEventListener('pointerleave', leave);
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', () => {
        if (!mq.matches) {
          clear();
          on = false;
          if (layer) layer.dataset['scrollPreview'] = loaded ? 'ready' : 'idle';
        }
      });
    }
    if (card.matches && card.matches(':hover')) load();
  }
}
