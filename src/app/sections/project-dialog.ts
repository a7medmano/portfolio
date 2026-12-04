import { TranslatePipe } from '@ngx-translate/core';
import { Component, ElementRef, computed, inject } from '@angular/core';
import { LangService } from '../services/lang.service';
import { ProjectDialogService } from '../services/project-dialog.service';

/** Project details modal (native <dialog>). Clicking the backdrop closes it. */
@Component({
  selector: 'dialog[app-project-dialog]',
  imports: [TranslatePipe],
  templateUrl: './project-dialog.html',
  host: { '(click)': 'onBackdrop($event)' },
})
export class ProjectDialog {
  protected readonly dialog = inject(ProjectDialogService);
  private readonly lang = inject(LangService);
  private readonly el = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;

  protected readonly isAr = computed(() => this.lang.lang() === 'ar');
  private readonly copy = computed(() => {
    const p = this.dialog.current();
    return p ? (this.isAr() ? p.detail.ar : p.detail.en) : null;
  });
  protected readonly img = computed(() => {
    const p = this.dialog.current();
    return p ? 'assets/img/projects/' + p.detail.img + '.webp' : null;
  });
  protected readonly title = computed(() => this.copy()?.t ?? '');
  protected readonly desc = computed(() => this.copy()?.d ?? '');
  protected readonly stack = computed(() => this.dialog.current()?.detail.stack ?? []);
  protected readonly does = computed(() => this.copy()?.w ?? []);
  protected readonly links = computed(() => {
    const p = this.dialog.current();
    if (!p) return [];
    const a = this.isAr();
    const out = [{ label: a ? 'عرض مباشر ↗' : 'Live demo ↗', href: p.detail.demo }];
    if (p.detail.code) out.push({ label: a ? 'الكود ↗' : 'Code ↗', href: p.detail.code });
    return out;
  });

  constructor() {
    this.dialog.register(this.el);
  }

  protected onBackdrop(e: Event): void {
    if (e.target === this.el) this.el.close();
  }
}
