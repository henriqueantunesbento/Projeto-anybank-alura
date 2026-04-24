import { Component, input } from '@angular/core';
import { Transacao } from '../modelos/transacao';
import { TransacaoComponent } from './transacao/transacao';

@Component({
  selector: 'app-extrato',
  imports: [TransacaoComponent],
  templateUrl: './extrato.html',
  styleUrl: './extrato.css',
})
export class Extrato {
  transacoes = input.required<Transacao[]>()
}
