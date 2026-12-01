import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL, AuthService } from './auth.service';

// Põe "Authorization: Bearer <token>" só nas chamadas para a nossa API.
// O ViaCEP (e qualquer outro site) NÃO recebe o token: ele não pode vazar para terceiros.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const ehNossaApi = req.url.startsWith(API_URL);
  const ehLogin = req.url.endsWith('/auth/login');

  if (!token || !ehNossaApi || ehLogin) {
    return next(req);
  }

  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
