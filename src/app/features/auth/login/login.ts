import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }

    const { username, password } = this.loginForm.value;

    this.authService.login(username, password).subscribe({
      next: (res: any) => {
        // save token
        localStorage.setItem('token', res.token);

        // example: role-based navigation
        if (res.role === 'employee') {
          this.router.navigate(['/employee']);
        } else if (res.role === 'manager') {
          this.router.navigate(['/manager']);
        } else if (res.role === 'admin') {
          this.router.navigate(['/admin']);
        }
      },
      error: () => {
        this.errorMessage = 'Invalid credentials, please try again.';
      }
    });
  }
}
