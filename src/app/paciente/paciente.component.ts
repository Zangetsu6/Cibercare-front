import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paciente',
  standalone: true, // 👈 esto permite usar el componente sin un módulo
  imports: [CommonModule],
  templateUrl: './paciente.component.html', // 👈 nombre correcto del archivo
  styleUrls: ['./paciente.component.css'] // 👈 plural con “s”
})
export class PacienteComponent { }
