import { Component } from '@angular/core';
import { ArText } from '../directives/i18n.directives';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-services]',
  imports: [SplitHead, ArText],
  templateUrl: './services.html',
})
export class Services {}
