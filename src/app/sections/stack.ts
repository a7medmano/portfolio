import { Tx } from '../directives/tx';
import { Component } from '@angular/core';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-stack]',
  imports: [SplitHead, Tx],
  templateUrl: './stack.html',
})
export class Stack {}
