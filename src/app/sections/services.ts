import { Tx } from '../directives/tx';
import { Component } from '@angular/core';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-services]',
  imports: [SplitHead, Tx],
  templateUrl: './services.html',
})
export class Services {}
