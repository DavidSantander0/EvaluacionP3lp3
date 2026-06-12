import { Component, ViewChild } from '@angular/core';
import { Registro } from './components/registro/registro';
import { Lista } from './components/lista/lista';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Registro, Lista],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  
  @ViewChild('lista') listaComponent!: Lista;

  actualizarLista() {
    if (this.listaComponent) {
      this.listaComponent.cargarVisitas();
    }
  }
}