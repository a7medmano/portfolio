import { Routes } from '@angular/router';
import { Home } from './home';

/** One page. Anything else falls back to it, so a mistyped hash never shows an empty screen. */
export const routes: Routes = [
  { path: '', component: Home },
  { path: '**', redirectTo: '' },
];
