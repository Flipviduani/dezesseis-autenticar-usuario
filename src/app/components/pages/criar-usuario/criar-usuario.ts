import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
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

  formCriarUsuario = new FormGroup({
    nome : new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
    email : new FormControl('', [
      Validators.required,
      Validators.email,
    ]),
    senha : new FormControl('', [
      Validators.required,
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
    ])
  });

  criarUsuario() {
    console.log(this.formCriarUsuario.value);
  }

}
