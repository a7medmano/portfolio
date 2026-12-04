import { Component } from '@angular/core';
import { ArText } from '../directives/i18n.directives';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-experience]',
  imports: [SplitHead, ArText],
  templateUrl: './experience.html',
})
export class Experience {}
