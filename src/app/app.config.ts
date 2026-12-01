import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

import { routes } from './app.routes';
import { authInterceptor } from './auth/auth.interceptor';
import { erroInterceptor } from './auth/erro.interceptor';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // A ordem importa: o authInterceptor põe o token, o erroInterceptor trata a resposta
    provideHttpClient(withInterceptors([authInterceptor, erroInterceptor])),
    { provide: LOCALE_ID, useValue: 'pt-BR' }
  ]
};
