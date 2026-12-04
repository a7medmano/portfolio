import { TranslatePipe } from '@ngx-translate/core';
import { Tx } from '../directives/tx';
import { Component } from '@angular/core';

@Component({
  selector: 'section[app-hero]',
  imports: [Tx, TranslatePipe],
  templateUrl: './hero.html',
})
export class Hero {}
