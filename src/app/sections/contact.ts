import { Component, inject } from '@angular/core';
import { ArText } from '../directives/i18n.directives';
import { SplitHead } from '../directives/split-head';
import { LangService } from '../services/lang.service';

@Component({
  selector: 'section[app-contact]',
  imports: [SplitHead, ArText],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly lang = inject(LangService);

  protected fromPh(): string {
    return this.lang.isAr()
      ? 'name@example.com أو \u2066+20 1xxxxxxxxx\u2069'
      : 'name@example.com or +20 1xxxxxxxxx';
  }

  protected msgPh(): string {
    return this.lang.isAr() ? 'احكيلي عن مشروعك...' : 'Tell me about your project...';
  }

  /** The form has no backend: it opens the visitor's mail app with the message filled in. */
  protected submit(e: Event, from: string, msg: string): void {
    e.preventDefault();
    location.href =
      'mailto:ahmedmanomano134@gmail.com?subject=' +
      encodeURIComponent('Project inquiry') +
      '&body=' +
      encodeURIComponent(msg.trim() + '\n\nReply to: ' + from.trim());
  }
}
