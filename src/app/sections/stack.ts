import { Component } from '@angular/core';
import { ArText } from '../directives/i18n.directives';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-stack]',
  imports: [SplitHead, ArText],
  templateUrl: './stack.html',
})
export class Stack {}
