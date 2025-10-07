import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './header/header';
import { About } from './about/about';
import { Home } from './home/home';
import { ListaProdutos } from './lista-produtos/lista-produtos';
import { ProdutoDetalhe } from './produto-detalhe/produto-detalhe';
import { PageNotFound } from './page-not-found/page-not-found';


@NgModule({
  declarations: [
    App,
    Header,
    About,
    Home,
    ProdutoDetalhe,
    PageNotFound,
  ],
  imports: [
    BrowserModule,
    ListaProdutos,
    AppRoutingModule,
    
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
