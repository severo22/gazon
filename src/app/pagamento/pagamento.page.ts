import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonRadio,
  IonRadioGroup,
  IonButton,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.page.html',
  styleUrls: ['./pagamento.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonRadio,
    IonRadioGroup,
    IonButton,
  ],
})
export class PagamentoPage {
  metodoSelecionado: string | null = null;

  constructor(private alertCtrl: AlertController, private router: Router) {}

  onMetodoChange(valor: string) {
    this.metodoSelecionado = valor;
  }

  async processarPagamento() {
    if (!this.metodoSelecionado) {
      const alert = await this.alertCtrl.create({
        header: 'Atenção',
        message: 'Por favor, selecione uma forma de pagamento.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    // Pode adicionar aqui a rotina de pagamento real
    // Depois que o pagamento for confirmado, navegue para a página sucesso
    this.router.navigate(['/sucesso']);
  }
}
