import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  error: string = '';
  loading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    if (!this.name || !this.email || !this.password) {
      this.error = 'Please fill in all fields';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.register(this.email, this.password, this.name).subscribe({
      next: () => {
        this.authService.login(this.email, this.password).subscribe({
          next: (res: any) => {
            this.authService.saveSession(res.data.token, res.data.user);
            alert('Registration successful! Redirecting...');
            this.router.navigate(['/posts']);
          },
          error: (e: HttpErrorResponse) => {
            this.error = e.error?.message || 'Registration failed';
            this.loading = false;
          }
        });
      },
      error: (e: HttpErrorResponse) => {
        this.error = e.error?.message || 'Registration failed';
        this.loading = false;
      }
    });
  }
}
