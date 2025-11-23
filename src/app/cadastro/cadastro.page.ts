import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NavController } from '@ionic/angular/standalone';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/angular/standalone';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Endereco {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
  ]
})
export class CadastroPage {
  cadastroForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private navCtrl: NavController,
    private http: HttpClient
  ) {
    this.cadastroForm = this.fb.group({
      nome: ['', Validators.required],
      sobrenome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required],
      cpf: ['', Validators.required],
      cep: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(8)]],
      logradouro: [''],
      complemento: [''],
      bairro: [''],
      localidade: [''],
      uf: ['']
    });

    this.cadastroForm.get('cep')?.valueChanges.subscribe(cep => {
      if (cep && cep.length === 8) {
        this.buscarEndereco(cep);
      } else {
        this.limparEndereco();
      }
    });
  }

  buscarEndereco(cep: string) {
    this.buscarCep(cep).subscribe({
      next: (endereco: Endereco) => {
        if (!endereco.erro) {
          this.cadastroForm.patchValue({
            logradouro: endereco.logradouro,
            complemento: endereco.complemento,
            bairro: endereco.bairro,
            localidade: endereco.localidade,
            uf: endereco.uf
          });
        } else {
          alert('CEP não encontrado.');
          this.limparEndereco();
        }
      },
      error: () => {
        alert('Erro ao buscar endereço pelo CEP.');
        this.limparEndereco();
      }
    });
  }

  limparEndereco() {
    this.cadastroForm.patchValue({
      logradouro: '',
      complemento: '',
      bairro: '',
      localidade: '',
      uf: ''
    });
  }

  buscarCep(cep: string): Observable<Endereco> {
    return this.http.get<Endereco>(`https://viacep.com.br/ws/${cep}/json/`);
  }

  handleCadastro() {
    if (this.cadastroForm.valid) {
      const formValues = this.cadastroForm.value;
      console.log('Dados do cadastro:', formValues);
      this.navCtrl.navigateRoot('/home'); // ou qualquer outra rota
    } else {
      alert('Por favor, preencha todos os campos corretamente.');
    }
  }
}
