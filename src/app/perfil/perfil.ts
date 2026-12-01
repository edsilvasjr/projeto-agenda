import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { Usuario } from '../auth/auth.model';
import { CepService, Endereco } from '../cep/cep.service';
import { validarCep } from '../cep/cep.validacao';

@Component({
  imports: [FormsModule],
  selector: 'app-perfil',
  styleUrl: './perfil.css',
  templateUrl: './perfil.html',
})
export class Perfil {
  private auth = inject(AuthService);
  private cepService = inject(CepService);
  private router = inject(Router);

  usuario = signal<Usuario | null>(null);
  erroPerfil = signal('');

  cep = '';
  endereco = signal<Endereco | null>(null);
  erroCep = signal('');
  buscando = signal(false);

  constructor() {
    this.auth.perfil().subscribe({
      next: usuario => this.usuario.set(usuario),
      // Token inválido: o erroInterceptor já manda para /entrar
      error: () => this.erroPerfil.set('Não foi possível carregar o perfil.')
    });
  }

  buscarCep(): void {
    this.endereco.set(null);

    const erro = validarCep(this.cep);
    this.erroCep.set(erro ?? '');

    if (erro) {
      return;
    }

    this.buscando.set(true);

    this.cepService.buscar(this.cep).subscribe({
      next: endereco => {
        this.buscando.set(false);

        if (endereco === null) {
          this.erroCep.set('CEP não encontrado.');
        } else {
          this.endereco.set(endereco);
        }
      },
      error: () => {
        this.buscando.set(false);
        this.erroCep.set('Não foi possível consultar o CEP. Tente novamente.');
      }
    });
  }

  sair(): void {
    this.auth.sair();
    this.router.navigate(['/entrar']);
  }
}
