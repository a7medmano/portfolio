import { Tx } from '../directives/tx';
import { Component } from '@angular/core';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-experience]',
  imports: [SplitHead, Tx],
  templateUrl: './experience.html',
})
export class Experience {}
