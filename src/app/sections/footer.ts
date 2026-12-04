import { Component } from '@angular/core';
import { ArText, ArAria } from '../directives/i18n.directives';

@Component({
  selector: 'footer[app-footer]',
  imports: [ArText, ArAria],
  templateUrl: './footer.html',
})
export class Footer {}
