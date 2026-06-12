import { Component, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { VisitasService } from '../../services/visitas';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class Registro {
  private fb = inject(FormBuilder);
  private visitasService = inject(VisitasService);
  
  @Output() visitaRegistrada = new EventEmitter<void>();

  registroForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    motivo: ['', Validators.required]
  });

  mensaje: string = '';

  onSubmit() {
    if (this.registroForm.valid) {
      this.visitasService.registrarVisita(this.registroForm.value).subscribe({
        next: () => {
          this.mensaje = 'Visita registrada con éxito.';
          this.registroForm.reset();
          this.visitaRegistrada.emit();
          setTimeout(() => this.mensaje = '', 3000);
        },
        error: (err) => console.error(err)
      });
    }
  }
}