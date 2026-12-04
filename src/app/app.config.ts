import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { BundledTranslateLoader } from './i18n/loader';
import { routes } from './app.routes';

/** Hash routing: the site deploys to any static host with no rewrite rules. */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withHashLocation()),
    provideClientHydration(withEventReplay()),
    provideTranslateService({ lang: 'en', fallbackLang: 'en' }),
    provideTranslateLoader(BundledTranslateLoader),
  ],
};
