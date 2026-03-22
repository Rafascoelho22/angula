import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ListagemComponent } from './pages/listagem/listagem';
import { DetalhamentoComponent } from './pages/detalhamento/detalhamento';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'produtos', component: ListagemComponent },
  { path: 'produto/:id', component: DetalhamentoComponent },
  { path: '**', redirectTo: '' }
];
