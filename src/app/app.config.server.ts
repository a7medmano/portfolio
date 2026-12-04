import { LocationStrategy, PathLocationStrategy } from '@angular/common';
import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

export const serverConfig: ApplicationConfig = mergeApplicationConfig(appConfig, {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    // The browser uses hash routing; the prerender walks the plain path so it emits the page, not a redirect.
    { provide: LocationStrategy, useClass: PathLocationStrategy },
  ],
});
