import { Component } from '@angular/core';
import { ArText, ArAlt } from '../directives/i18n.directives';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-about]',
  imports: [SplitHead, ArText, ArAlt],
  templateUrl: './about.html',
})
export class About {}
