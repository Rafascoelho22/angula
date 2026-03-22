import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { produtos, Produto } from '../../products';

@Component({
  selector: 'app-detalhamento',
  imports: [CommonModule],
  templateUrl: './detalhamento.html',
  styleUrl: './detalhamento.css',
})
export class DetalhamentoComponent implements OnInit {
  produto: Produto | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = produtos.find(p => p.id === id);
  }
}
