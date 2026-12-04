import { Component } from '@angular/core';
import { Lista } from './components/lista/lista';
import { Formulario } from './components/formulario/formulario';

@Component({
  imports: [Lista, Formulario],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
