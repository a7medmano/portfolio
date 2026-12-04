import { Component } from '@angular/core';
import { ArText, ArAria } from '../directives/i18n.directives';

@Component({
  selector: 'section[app-hero]',
  imports: [ArText, ArAria],
  templateUrl: './hero.html',
})
export class Hero {}
