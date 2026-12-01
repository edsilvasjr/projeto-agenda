import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CepService, Endereco } from './cep.service';
import { validarCep } from './cep.validacao';

describe('CepService', () => {
  let service: CepService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CepService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('busca no ViaCEP só com os dígitos', () => {
    service.buscar('40140-110').subscribe();

    const req = http.expectOne('https://viacep.com.br/ws/40140110/json/');
    expect(req.request.method).toBe('GET');
    req.flush({});
  });

  it('traduz o DTO do ViaCEP para o Endereco da tela', () => {
    let resultado: Endereco | null = null;
    service.buscar('40140110').subscribe(e => (resultado = e));

    http.expectOne('https://viacep.com.br/ws/40140110/json/').flush({
      cep: '40140-110', logradouro: 'Avenida Sete de Setembro', complemento: '',
      bairro: 'Barra', localidade: 'Salvador', uf: 'BA',
    });

    expect(resultado).toEqual({
      rua: 'Avenida Sete de Setembro', bairro: 'Barra', cidade: 'Salvador', uf: 'BA',
    });
  });

  it('CEP inexistente (200 com erro) vira null', () => {
    let resultado: Endereco | null | undefined;
    service.buscar('99999999').subscribe(e => (resultado = e));

    http.expectOne('https://viacep.com.br/ws/99999999/json/').flush({ erro: 'true' });

    expect(resultado).toBeNull();
  });
});

describe('validarCep', () => {
  it('aceita 8 dígitos, com ou sem hífen', () => {
    expect(validarCep('40140110')).toBeNull();
    expect(validarCep('40140-110')).toBeNull();
  });

  it('recusa CEP curto', () => {
    expect(validarCep('123')).toBe('O CEP deve ter 8 dígitos.');
  });

  it('recusa vazio', () => {
    expect(validarCep('')).toBe('Informe o CEP.');
  });
});
