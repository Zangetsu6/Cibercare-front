import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CitasService } from './citas.component.spec';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe],
  templateUrl: './citas.component.html',
  styleUrls: ['./citas.component.css']
})
export class CitasComponent implements OnInit {
  citas: any[] = [];
  citaForm!: FormGroup;
  modoEdicion = false;
  idSeleccionado: number | null = null;

  constructor(private citasService: CitasService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cargarCitas();
    this.inicializarFormulario();
  }

  inicializarFormulario() {
    this.citaForm = this.fb.group({
      idPaciente: ['', Validators.required],
      idDoctor: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      motivo: ['', Validators.required]
    });
  }

  cargarCitas() {
    this.citasService.obtenerCitas().subscribe({
      next: (data) => (this.citas = data),
      error: (err) => console.error(err)
    });
  }

  guardarCita() {
    if (this.citaForm.invalid) return;
    const cita = this.citaForm.value;

    if (this.modoEdicion && this.idSeleccionado) {
      this.citasService.actualizarCita(this.idSeleccionado, cita).subscribe(() => {
        this.cancelarEdicion();
        this.cargarCitas();
      });
    } else {
      this.citasService.crearCita(cita).subscribe(() => {
        this.citaForm.reset();
        this.cargarCitas();
      });
    }
  }

  editarCita(cita: any) {
    this.modoEdicion = true;
    this.idSeleccionado = cita.id;
    this.citaForm.patchValue(cita);
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.idSeleccionado = null;
    this.citaForm.reset();
  }
}
