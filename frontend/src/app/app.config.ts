import {
  ApplicationConfig,
  ErrorHandler,
  provideZoneChangeDetection,
  provideAppInitializer,
  inject,
} from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';
import { AnalyticsService } from './core/analytics/analytics.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() => inject(AnalyticsService).start()),
    { provide: ErrorHandler, useExisting: AnalyticsService },
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    // No provideClientHydration(): pages are prerendered (SSG) for crawlers, and the browser
    // re-renders them from scratch. With hydration on, any part that renders differently in
    // the browser (consent notice after a choice, WebGL hero, custom cursor) left the server's
    // copy on screen with no click handlers. app.config.spec.ts keeps it off.
    provideHttpClient(withFetch()),

  ],
};
