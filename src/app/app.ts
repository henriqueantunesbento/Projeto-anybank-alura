import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Banner } from './banner/banner';
import { FormNovaTransacao } from './form-nova-transacao/form-nova-transacao';
import { TipoTransacao, Transacao } from './modelos/transacao';
import { Extrato } from './extrato/extrato';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, 
    Banner,
  FormNovaTransacao, 
  Extrato],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  transacoes = signal<Transacao[]>([]);
  
  saldo = computed(() => {
    return this.transacoes().reduce((acc, transacaoAtual) => {
      switch(transacaoAtual.tipo) {
        case TipoTransacao.depositoTransacao:
          return acc + transacaoAtual.valor;
      case TipoTransacao.saqueTransacao:
        return acc - transacaoAtual.valor;

      default:
        throw new Error("Transação não identificada");
      }
      return acc + transacaoAtual.valor;
    }, 0);
  });

  processarTransacao(transacao: Transacao) {
    if (transacao.tipo === TipoTransacao.saqueTransacao && transacao.valor > this.saldo()) {
      alert("Seu saldo insuficiente para realizar o saque.");
      return;
    }
    this.transacoes.update((listaAtual) => [transacao, ...listaAtual]);

    console.log(this.transacoes());
  }
}
