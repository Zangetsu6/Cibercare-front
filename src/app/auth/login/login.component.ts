import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessages: string[] = [];
  successMessage: string | null = null;
  isLoading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.errorMessages = [];
    this.successMessage = null;
    this.isLoading = true;

    const credentials = {
      username: this.username,
      password: this.password,
    };

    this.authService.login(credentials).subscribe({
      next: (response) => {
        console.log('Login response:', response);
        this.isLoading = false;

        const token = response.token;
        localStorage.setItem('token', token);

        // ✅ Decodificar el token para leer el rol
        interface JwtPayload {
          authorities: string[];
          sub: string;
          exp: number;
          iat: number;
        }

        const decoded: JwtPayload = jwtDecode(token);
        console.log('Decoded token:', decoded);

        const authorities = decoded.authorities || [];

        if (authorities.includes('ADMIN')) {
          this.router.navigate(['/admin']);
        } else if (authorities.includes('DOCTOR')) {
          this.router.navigate(['/doctor']);
        } else if (authorities.includes('PACIENTE')) {
          this.router.navigate(['/paciente']);
        } else {
          this.successMessage = 'Inicio de sesión exitoso';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessages = [
          error.error?.message || 'Usuario o contraseña incorrectos.',
        ];
      },
    });
  }
}
