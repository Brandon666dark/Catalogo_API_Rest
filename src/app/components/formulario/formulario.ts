import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Post } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule, JsonPipe],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario {
  private api = inject(ApiService);

  title = '';
  body = '';
  respuesta = signal<Post | null>(null);
  error = signal<string | null>(null);

  enviar(): void {
    this.error.set(null);
    this.api.crearPost({ title: this.title, body: this.body, userId: 1 }).subscribe({
      next: (r) => this.respuesta.set(r),
      error: () => this.error.set('No se pudo enviar el formulario')
    });
  }
}
