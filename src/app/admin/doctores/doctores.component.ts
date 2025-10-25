import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DoctoresService } from './doctores.component.spec';

@Component({
  selector: 'app-doctores',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './doctores.component.html',
  styleUrls: ['./doctores.component.css']
})
export class DoctoresComponent implements OnInit {
  doctores: any[] = [];
  doctorForm!: FormGroup;
  modoEdicion = false;
  idSeleccionado: number | null = null;

  constructor(private doctorService: DoctoresService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cargarDoctores();
    this.inicializarFormulario();
  }

  inicializarFormulario() {
    this.doctorForm = this.fb.group({
      nombre: ['', Validators.required],
      especialidad: ['', Validators.required],
      telefono: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  cargarDoctores() {
    this.doctorService.obtenerDoctores().subscribe({
      next: (data) => (this.doctores = data),
      error: (err) => console.error(err)
    });
  }

  guardarDoctor() {
    if (this.doctorForm.invalid) return;
    const doctor = this.doctorForm.value;

    if (this.modoEdicion && this.idSeleccionado) {
      this.doctorService.actualizarDoctor(this.idSeleccionado, doctor).subscribe(() => {
        this.cancelarEdicion();
        this.cargarDoctores();
      });
    } else {
      this.doctorService.crearDoctor(doctor).subscribe(() => {
        this.doctorForm.reset();
        this.cargarDoctores();
      });
    }
  }

  editarDoctor(doctor: any) {
    this.modoEdicion = true;
    this.idSeleccionado = doctor.id;
    this.doctorForm.patchValue(doctor);
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.idSeleccionado = null;
    this.doctorForm.reset();
  }
}
