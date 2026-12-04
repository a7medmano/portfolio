import { Component, inject } from '@angular/core';
import { ArText, ArAria } from '../directives/i18n.directives';
import { LangService } from '../services/lang.service';

@Component({
  selector: 'header[app-header]',
  imports: [ArText, ArAria],
  templateUrl: './header.html',
})
export class Header {
  protected readonly lang = inject(LangService);
  protected isAr(): boolean {
    return this.lang.lang() === 'ar';
  }
}
