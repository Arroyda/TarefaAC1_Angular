import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  mostrarImagem = true;

  toggleImagem() {
    this.mostrarImagem = !this.mostrarImagem;
  }
}

