import { Tx } from '../directives/tx';
import { Component } from '@angular/core';

@Component({
  selector: 'section[app-band]',
  imports: [Tx],
  templateUrl: './band.html',
})
export class Band {}
