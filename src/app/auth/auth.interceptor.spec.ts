import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let client: HttpClient;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    client = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('põe o Authorization na nossa API quando há token', () => {
    localStorage.setItem('token', 'abc123');
    client.get('https://dummyjson.com/auth/me').subscribe();

    const req = http.expectOne('https://dummyjson.com/auth/me');
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc123');
    req.flush({});
  });

  it('não põe o Authorization no ViaCEP, mesmo com token', () => {
    localStorage.setItem('token', 'abc123');
    client.get('https://viacep.com.br/ws/40020000/json/').subscribe();

    const req = http.expectOne('https://viacep.com.br/ws/40020000/json/');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });

  it('não põe o Authorization quando não há token', () => {
    client.get('https://dummyjson.com/auth/me').subscribe();

    const req = http.expectOne('https://dummyjson.com/auth/me');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });

  it('não põe o Authorization no próprio login', () => {
    localStorage.setItem('token', 'abc123');
    client.post('https://dummyjson.com/auth/login', {}).subscribe();

    const req = http.expectOne('https://dummyjson.com/auth/login');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });
});
