import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonContent,
  IonSearchbar,
  IonGrid,
  IonRow,
  IonCol,
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produto',
  templateUrl: './produto.page.html',
  styleUrls: ['./produto.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonIcon,
    IonContent,
    IonSearchbar,
    IonGrid,
    IonRow,
    IonCol,
  ],
})
export class ProdutoPage {
  produtos = [
    { peso: '2kg', preco: 3.99 },
    { peso: '5kg', preco: 6.99 },
    { peso: '10kg', preco: 11.99 },
    { peso: '13kg', preco: 14.99 },
    { peso: '20kg', preco: 21.99 },
    { peso: '45kg', preco: 46.99 },
  ];

  produtoSelecionado: { peso: string; preco: number } | null = null;

  constructor(private alertController: AlertController, private router: Router) {}

  selecionarProduto(p: { peso: string; preco: number }) {
    this.produtoSelecionado = p;
  }

  async showCompanyInfo() {
    const alert = await this.alertController.create({
      header: 'Sobre a GasOn',
      message:
        'Somos uma empresa especializada na entrega de gás com qualidade, rapidez e segurança. Atendemos residências, comércios e indústrias. Conte conosco para abastecer seu lar!',
      buttons: ['OK'],
    });
    await alert.present();
  }

  irParaPagamento() {
    if (this.produtoSelecionado) {
      // Navega para o path da página pagamento, você pode passar parâmetros
      this.router.navigate(['/pagamento'], {
        queryParams: {
          peso: this.produtoSelecionado.peso,
          preco: this.produtoSelecionado.preco,
        },
      });
      } else {
    // Talvez alertar para o usuário selecionar um produto antes
    }
  }
}


