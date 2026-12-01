import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { RespostaLogin, Usuario } from './auth.model';

export const API_URL = 'https://dummyjson.com';
const CHAVE_TOKEN = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  // Faz o login e, se der certo, guarda o token. Senha errada cai no error do subscribe
  entrar(username: string, password: string): Observable<RespostaLogin> {
    return this.http
      .post<RespostaLogin>(`${API_URL}/auth/login`, { username, password })
      .pipe(tap(resposta => localStorage.setItem(CHAVE_TOKEN, resposta.accessToken)));
  }

  // O token NÃO é passado aqui: quem coloca o Authorization é o authInterceptor
  perfil(): Observable<Usuario> {
    return this.http.get<Usuario>(`${API_URL}/auth/me`);
  }

  token(): string | null {
    return localStorage.getItem(CHAVE_TOKEN);
  }

  sair(): void {
    localStorage.removeItem(CHAVE_TOKEN);
  }
}
