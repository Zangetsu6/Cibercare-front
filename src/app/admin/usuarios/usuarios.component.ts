import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuariosService } from './usuarios.component.spec'; // corregido: importar el servicio real
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule], // imports necesarios
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css'],
  providers: [DatePipe] // si necesitas usar DatePipe en TS
})
export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  usuarioForm!: FormGroup;
  modoEdicion = false;
  idSeleccionado: number | null = null;

  constructor(private usuarioService: UsuariosService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cargarUsuarios();
    this.inicializarFormulario();
  }

  inicializarFormulario() {
    this.usuarioForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      rol: ['', Validators.required]
    });
  }

  cargarUsuarios() {
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (data) => this.usuarios = data,
      error: (err) => console.error(err)
    });
  }

  guardarUsuario() {
    if (this.usuarioForm.invalid) return;
    const usuario = this.usuarioForm.value;

    if (this.modoEdicion && this.idSeleccionado) {
      this.usuarioService.actualizarUsuario(this.idSeleccionado, usuario).subscribe(() => {
        this.cancelarEdicion();
        this.cargarUsuarios();
      });
    } else {
      this.usuarioService.crearUsuario(usuario).subscribe(() => {
        this.usuarioForm.reset();
        this.cargarUsuarios();
      });
    }
  }

  editarUsuario(usuario: any) { // ✅ agregar método que faltaba
    this.modoEdicion = true;
    this.idSeleccionado = usuario.id;
    this.usuarioForm.patchValue(usuario);
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.idSeleccionado = null;
    this.usuarioForm.reset();
  }
}
