import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Produtos } from '../models/produtos';

@Component({
  selector: 'app-lista-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-produtos.html',
  styleUrls: ['./lista-produtos.css']
})
export class ListaProdutos {
  nome: string = '';
  produtos: Produtos[] = [
    {
      id: 1,  nome: 'The Last of Us',  preco: 'R$ 239.99',  descricao:"The Last of Us é um jogo eletrônico de ação-aventura e sobrevivência desenvolvido pela Naughty Dog e publicado pela Sony Computer Entertainment. Ele foi lançado exclusivamente para PlayStation 3 em 14 de junho de 2013." ,  emEstoque: 10
    },
    {
      id: 2,  nome: 'Lego Party',  preco: 'R$ 149.99',  descricao:"Lego Party! é um jogo eletrônico de festa de 2025 desenvolvido pela SMG Studio e publicado pela Fictions. O jogo foi lançado em 30 de setembro de 2025 para Windows, Nintendo Switch, PlayStation 4, PlayStation 5, Xbox One e Xbox Series X/S." ,  emEstoque: 5
    },
    {
      id: 3,  nome: 'God of War Ragnarok',  preco: 'R$ 179.99',  descricao:"God of War Ragnarök é um jogo eletrônico de ação-aventura desenvolvido pela Santa Monica Studio e publicado pela Sony Interactive Entertainment. Foi lançado em 9 de novembro de 2022 para PlayStation 4 e PlayStation 5. Uma versão foi lançado para o Windows em 19 de setembro de 2024." ,  emEstoque: 2
    }
  ];
  constructor(private router: Router) {}

  verDetalhe(id: number): void {
    this.router.navigate(['/produto-detalhe', id]);
  }
}
