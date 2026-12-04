import { Component } from '@angular/core';
import { ArText } from '../directives/i18n.directives';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-cta]',
  imports: [SplitHead, ArText],
  templateUrl: './cta.html',
})
export class Cta {}
