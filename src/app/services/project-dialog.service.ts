import { ApplicationRef, Injectable, inject, signal } from '@angular/core';
import { PROJECTS, Project } from '../data/projects.data';

/** Holds which project the details dialog shows, and opens the native dialog element. */
@Injectable({ providedIn: 'root' })
export class ProjectDialogService {
  private readonly app = inject(ApplicationRef);
  private dialog: HTMLDialogElement | null = null;

  readonly current = signal<Project | null>(null);

  register(el: HTMLDialogElement): void {
    this.dialog = el;
  }

  open(key: string): void {
    const p = PROJECTS.find((x) => x.key === key);
    if (!p || !this.dialog) return;
    this.current.set(p);
    this.app.tick(); // paint the content first, then show the dialog
    if (this.dialog.showModal) this.dialog.showModal();
    else this.dialog.setAttribute('open', '');
  }

  close(): void {
    this.dialog?.close();
  }
}
