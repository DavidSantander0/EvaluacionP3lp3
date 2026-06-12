import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VisitasService, Visita } from '../../services/visitas';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista.html',
  styleUrls: ['./lista.css']
})
export class Lista implements OnInit {
  private visitasService = inject(VisitasService);
  visitas: Visita[] = [];

  ngOnInit() {
    this.cargarVisitas();
  }

  cargarVisitas() {
    this.visitasService.obtenerVisitas().subscribe({
      next: (data) => this.visitas = data,
      error: (err) => console.error(err)
    });
  }
}