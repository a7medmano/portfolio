import { Component } from '@angular/core';
import { ArText } from '../directives/i18n.directives';

@Component({
  selector: 'section[app-band]',
  imports: [ArText],
  templateUrl: './band.html',
})
export class Band {}
