import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { BoasVindas } from '../../banner/boas-vindas/boas-vindas';
import { TipoTransacao, Transacao } from '../../modelos/transacao';

@Component({
  selector: 'app-transacao',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './transacao.html',
  styleUrl: './transacao.css',
})
export class TransacaoComponent {
  transacao = input.required<Transacao>() 
  tipoValor = computed(() => {
    if (this.transacao().tipo === TipoTransacao.saqueTransacao) {
      return -this.transacao().valor;
    } else {
      return this.transacao().valor;
    }
  }) 
}
