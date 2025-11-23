import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'cadastro',
    loadComponent: () => import('./cadastro/cadastro.page').then( m => m.CadastroPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'produto',
    loadComponent: () => import('./produto/produto.page').then( m => m.ProdutoPage)
  },
  {
    path: 'pagamento',
    loadComponent: () => import('./pagamento/pagamento.page').then( m => m.PagamentoPage)
  },
  {
    path: 'sucesso',
    loadComponent: () => import('./sucesso/sucesso.page').then( m => m.SucessoPage)
  },
  {
    path: 'figma',
    loadComponent: () => import('./figma/figma.page').then( m => m.FigmaPage)
  },
];
