import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

// O que a nossa tela usa
export interface Endereco {
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
}

// O que o ViaCEP devolve (DTO)
interface ViaCepDTO {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean | string; // CEP inexistente volta com status 200 e { "erro": "true" }
}

@Injectable({ providedIn: 'root' })
export class CepService {
  private http = inject(HttpClient);

  // Devolve null quando o CEP não existe. A tradução DTO -> Endereco fica aqui no serviço
  buscar(cep: string): Observable<Endereco | null> {
    const digitos = cep.replace(/\D/g, '');

    return this.http
      .get<ViaCepDTO>(`https://viacep.com.br/ws/${digitos}/json/`)
      .pipe(
        map(dto =>
          dto.erro
            ? null
            : { rua: dto.logradouro, bairro: dto.bairro, cidade: dto.localidade, uf: dto.uf }
        )
      );
  }
}
