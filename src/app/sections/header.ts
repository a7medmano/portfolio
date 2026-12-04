import { TranslatePipe } from '@ngx-translate/core';
import { Tx } from '../directives/tx';
import { Component, inject } from '@angular/core';
import { LangService } from '../services/lang.service';

@Component({
  selector: 'header[app-header]',
  imports: [Tx, TranslatePipe],
  templateUrl: './header.html',
})
export class Header {
  protected readonly lang = inject(LangService);
  protected isAr(): boolean {
    return this.lang.lang() === 'ar';
  }
}
