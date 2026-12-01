import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { vi } from 'vitest';
import { erroInterceptor } from './erro.interceptor';

describe('erroInterceptor', () => {
  let client: HttpClient;
  let http: HttpTestingController;
  let navegar: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([erroInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    client = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
    navegar = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
  });

  afterEach(() => http.verify());

  it('token inventado (401) limpa o token e volta para o login', () => {
    localStorage.setItem('token', 'token-inventado');
    client.get('https://dummyjson.com/auth/me').subscribe({ error: () => undefined });

    http
      .expectOne('https://dummyjson.com/auth/me')
      .flush({ message: 'Invalid/Expired Token!' }, { status: 401, statusText: 'Unauthorized' });

    expect(localStorage.getItem('token')).toBeNull();
    expect(navegar).toHaveBeenCalledWith(['/entrar']);
  });

  it('403 na nossa API também volta para o login', () => {
    localStorage.setItem('token', 'token-inventado');
    client.get('https://dummyjson.com/auth/me').subscribe({ error: () => undefined });

    http
      .expectOne('https://dummyjson.com/auth/me')
      .flush({}, { status: 403, statusText: 'Forbidden' });

    expect(navegar).toHaveBeenCalledWith(['/entrar']);
  });

  it('senha errada no login (400) não redireciona', () => {
    client.post('https://dummyjson.com/auth/login', {}).subscribe({ error: () => undefined });

    http
      .expectOne('https://dummyjson.com/auth/login')
      .flush({ message: 'Invalid credentials' }, { status: 400, statusText: 'Bad Request' });

    expect(navegar).not.toHaveBeenCalled();
  });

  it('erro do ViaCEP não apaga o token nem redireciona', () => {
    localStorage.setItem('token', 'abc123');
    client.get('https://viacep.com.br/ws/123/json/').subscribe({ error: () => undefined });

    http
      .expectOne('https://viacep.com.br/ws/123/json/')
      .flush('', { status: 400, statusText: 'Bad Request' });

    expect(localStorage.getItem('token')).toBe('abc123');
    expect(navegar).not.toHaveBeenCalled();
  });
});
