import { TranslatePipe } from '@ngx-translate/core';
import { Tx } from '../directives/tx';
import { Component } from '@angular/core';

@Component({
  selector: 'footer[app-footer]',
  imports: [Tx, TranslatePipe],
  templateUrl: './footer.html',
})
export class Footer {}
