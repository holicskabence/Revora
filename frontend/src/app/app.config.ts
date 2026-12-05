import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, DEFAULT_CURRENCY_CODE, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { TitleStrategy, provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';
import { provideLucideConfig } from '@lucide/angular';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { routes } from './app.routes';
import { LayoutStoreService } from './services/layout-store.service';
import { ThemeStoreService } from './services/theme-store.service';
import { TranslatedTitleStrategy } from './translated-title.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withViewTransitions({ skipInitialTransition: true })),
    { provide: TitleStrategy, useExisting: TranslatedTitleStrategy },
    provideHttpClient(withFetch()),
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'USD' },
    provideTranslateService({
      loader: provideTranslateHttpLoader({ prefix: '/i18n/', suffix: '.json' }),
      fallbackLang: 'en',
      lang: 'en',
    }),
    provideLucideConfig({ size: 16, strokeWidth: 1.75 }),
    provideAppInitializer(() => {
      inject(ThemeStoreService);
      inject(LayoutStoreService);
    }),
  ],
};
