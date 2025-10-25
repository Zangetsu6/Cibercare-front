import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HorariosService } from './horarios.component.spec';

@Component({
  selector: 'app-horarios',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe],
  templateUrl: './horarios.component.html',
  styleUrls: ['./horarios.component.css']
})
export class HorariosComponent implements OnInit {
  horarios: any[] = [];
  horarioForm!: FormGroup;
  modoEdicion = false;
  idSeleccionado: number | null = null;

  constructor(private horarioService: HorariosService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cargarHorarios();
    this.inicializarFormulario();
  }

  inicializarFormulario() {
    this.horarioForm = this.fb.group({
      fecha: ['', Validators.required],
      horaInicio: ['', Validators.required],
      horaFin: ['', Validators.required],
      idDoctor: ['', Validators.required]
    });
  }

  cargarHorarios() {
    this.horarioService.obtenerHorarios().subscribe({
      next: (data) => (this.horarios = data),
      error: (err) => console.error(err)
    });
  }

  guardarHorario() {
    if (this.horarioForm.invalid) return;
    const horario = this.horarioForm.value;

    if (this.modoEdicion && this.idSeleccionado) {
      this.horarioService.actualizarHorario(this.idSeleccionado, horario).subscribe(() => {
        this.cancelarEdicion();
        this.cargarHorarios();
      });
    } else {
      this.horarioService.crearHorario(horario).subscribe(() => {
        this.horarioForm.reset();
        this.cargarHorarios();
      });
    }
  }

  editarHorario(horario: any) {
    this.modoEdicion = true;
    this.idSeleccionado = horario.id;
    this.horarioForm.patchValue(horario);
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.idSeleccionado = null;
    this.horarioForm.reset();
  }
}
