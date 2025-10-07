import { PageNotFound } from './page-not-found/page-not-found';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { ListaProdutos } from './lista-produtos/lista-produtos';
import { ProdutoDetalhe } from './produto-detalhe/produto-detalhe';



const routes: Routes = [
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path: 'home', component: Home},
  {path: 'about', component: About},
  {path: 'lista-produtos', component: ListaProdutos},
  {path: 'produto-detalhe/:id', component: ProdutoDetalhe},
  {path: '**', component: PageNotFound}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
