import { Injectable } from '@angular/core';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import ar from './ar.json';
import en from './en.json';

/**
 * Both languages are bundled and returned synchronously, so the prerendered HTML and the first browser
 * render already have the copy and nothing is fetched at runtime.
 */
@Injectable()
export class BundledTranslateLoader extends TranslateLoader {
  getTranslation(lang: string): Observable<TranslationObject> {
    return of((lang === 'ar' ? ar : en) as TranslationObject);
  }
}
