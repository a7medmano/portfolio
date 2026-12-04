import { TranslatePipe } from '@ngx-translate/core';
import { Tx } from '../directives/tx';
import { Component } from '@angular/core';
import { SplitHead } from '../directives/split-head';

@Component({
  selector: 'section[app-about]',
  imports: [SplitHead, Tx, TranslatePipe],
  templateUrl: './about.html',
})
export class About {}
