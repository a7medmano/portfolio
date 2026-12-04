import { Tx } from '../directives/tx';
import { Component } from '@angular/core';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-cta]',
  imports: [SplitHead, Tx],
  templateUrl: './cta.html',
})
export class Cta {}
