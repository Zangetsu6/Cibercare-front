import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doctor',
  standalone: true, // 👈 muy importante si usas componentes standalone
  imports: [CommonModule],
  templateUrl: './doctor.component.html', // 👈 nombre correcto del archivo HTML
  styleUrls: ['./doctor.component.css'] // 👈 plural y con 's'
})
export class DoctorComponent { }
