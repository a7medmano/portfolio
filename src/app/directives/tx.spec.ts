import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { describe, expect, it } from 'vitest';
import { BundledTranslateLoader } from '../i18n/loader';
import { LangService } from '../services/lang.service';
import { Tx } from './tx';

@Component({ imports: [Tx], template: '<p tx="hero.start_a_project"></p>' })
class Host {}

describe('Tx', () => {
  it('renders the key and follows the language', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService({ lang: 'en', fallbackLang: 'en' }),
        provideTranslateLoader(BundledTranslateLoader),
      ],
    });
    const f = TestBed.createComponent(Host);
    await f.whenStable();
    const p = f.nativeElement.querySelector('p') as HTMLElement;
    expect(p.textContent).toBe('Start a Project');
    TestBed.inject(LangService).set('ar');
    await f.whenStable();
    expect(p.textContent).toBe('ابدأ مشروعك');
  });
});
