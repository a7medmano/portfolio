import { bootstrapApplication } from '@angular/platform-browser';
import { inject } from '@vercel/analytics';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .then(() => {
    // Vercel Web Analytics: cookieless page views, no personal data. Browser only, runs after the app is up.
    inject({ mode: 'auto' });
  })
  .catch((err) => console.error(err));
