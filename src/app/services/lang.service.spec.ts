import { TestBed } from '@angular/core/testing';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { beforeEach, describe, expect, it } from 'vitest';
import { BundledTranslateLoader } from '../i18n/loader';
import { LangService } from './lang.service';

describe('LangService', () => {
  let lang: LangService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService({ lang: 'en', fallbackLang: 'en' }),
        provideTranslateLoader(BundledTranslateLoader),
      ],
    });
    lang = TestBed.inject(LangService);
  });

  it('opens in English', () => {
    expect(lang.lang()).toBe('en');
    expect(lang.isAr()).toBe(false);
    expect(lang.touched()).toBe(false);
  });

  it('switches to Arabic: html lang, dir, title and signal', () => {
    lang.toggle();
    expect(lang.lang()).toBe('ar');
    expect(lang.isAr()).toBe(true);
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.title).toBe('أحمد علي | مطوّر واجهات أمامية Angular');
    expect(lang.touched()).toBe(true);
  });

  it('switches back to English', () => {
    lang.toggle();
    lang.toggle();
    expect(document.documentElement.dir).toBe('ltr');
    expect(document.title).toBe('Ahmed Ali | Angular Frontend Developer');
  });
});
