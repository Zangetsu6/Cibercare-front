import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PacientesService } from './pacientes.component.spec';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pacientes.component.html',
  styleUrls: ['./pacientes.component.css']
})
export class PacientesComponent implements OnInit {
  pacientes: any[] = [];
  pacienteForm!: FormGroup;
  modoEdicion = false;
  idSeleccionado: number | null = null;

  constructor(private pacienteService: PacientesService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cargarPacientes();
    this.inicializarFormulario();
  }

  inicializarFormulario() {
    this.pacienteForm = this.fb.group({
      nombre: ['', Validators.required],
      dni: ['', Validators.required],
      telefono: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  cargarPacientes() {
    this.pacienteService.obtenerPacientes().subscribe({
      next: (data) => (this.pacientes = data),
      error: (err) => console.error(err)
    });
  }

  guardarPaciente() {
    if (this.pacienteForm.invalid) return;
    const paciente = this.pacienteForm.value;

    if (this.modoEdicion && this.idSeleccionado) {
      this.pacienteService.actualizarPaciente(this.idSeleccionado, paciente).subscribe(() => {
        this.cancelarEdicion();
        this.cargarPacientes();
      });
    } else {
      this.pacienteService.crearPaciente(paciente).subscribe(() => {
        this.pacienteForm.reset();
        this.cargarPacientes();
      });
    }
  }

  editarPaciente(paciente: any) {
    this.modoEdicion = true;
    this.idSeleccionado = paciente.id;
    this.pacienteForm.patchValue(paciente);
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.idSeleccionado = null;
    this.pacienteForm.reset();
  }
}
