import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  selector: 'app-criar-usuario',
  styleUrl: './criar-usuario.css',
  templateUrl: './criar-usuario.html',
})
export class CriarUsuario {

  private http = inject(HttpClient);

  mensagemSucesso = signal('');
  mensagemErro = signal('');

  formCriarUsuario = new FormGroup({
    nome: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email,
    ]),
    senha: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
    ])
  });

  criarUsuario() {
    this.mensagemSucesso.set('')
    this.mensagemErro.set('');

    this.http.post<any>('http://localhost:8082/api/v1/usuario/criar', this.formCriarUsuario.value).subscribe({
      next: (resposta) => {
        this.mensagemSucesso.set(resposta.mensagem);
        this.formCriarUsuario.reset();
      },
      error: (e) => {
        this.mensagemErro.set(e.error.mensagem);
      }
    });

  }
}