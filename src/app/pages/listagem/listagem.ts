import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { produtos, Produto } from '../../products';

@Component({
  selector: 'app-listagem',
  imports: [CommonModule, RouterModule],
  templateUrl: './listagem.html',
  styleUrl: './listagem.css',
})
export class ListagemComponent {
  produtos: Produto[] = produtos;
}
