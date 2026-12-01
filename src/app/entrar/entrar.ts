import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  imports: [FormsModule],
  selector: 'app-entrar',
  styleUrl: './entrar.css',
  templateUrl: './entrar.html',
})
export class Entrar {
  private auth = inject(AuthService);
  private router = inject(Router);

  usuario = '';
  senha = '';
  erro = signal('');
  carregando = signal(false);

  entrar(): void {
    this.erro.set('');

    if (!this.usuario.trim() || !this.senha) {
      this.erro.set('Informe usuário e senha.');
      return;
    }

    this.carregando.set(true);

    this.auth.entrar(this.usuario.trim(), this.senha).subscribe({
      next: () => this.router.navigate(['/perfil']),
      error: () => {
        this.carregando.set(false);
        this.erro.set('Usuário ou senha inválidos.');
      }
    });
  }
}
