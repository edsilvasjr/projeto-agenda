import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { API_URL, AuthService } from './auth.service';

// Token inválido ou vencido (401/403) na nossa API: limpa o token e volta para o login.
// Senha errada no login (400) e erros do ViaCEP NÃO passam por aqui.
export const erroInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((erro: unknown) => {
      const ehNossaApi = req.url.startsWith(API_URL) && !req.url.endsWith('/auth/login');
      const naoAutorizado =
        erro instanceof HttpErrorResponse && (erro.status === 401 || erro.status === 403);

      if (ehNossaApi && naoAutorizado) {
        auth.sair();
        router.navigate(['/entrar']);
      }

      return throwError(() => erro);
    })
  );
};
