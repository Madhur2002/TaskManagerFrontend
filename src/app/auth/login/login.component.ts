import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; // 🔥 Added RouterModule
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule], // 🔥 Added RouterModule
  templateUrl: './login.component.html'
})
export class LoginComponent {

  loginData = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.authService.login(this.loginData)
      .subscribe({
        next: (res: any) => {
          localStorage.setItem('token', res.token);
          localStorage.setItem('role', res.role);

          alert('Login Successful');
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          // 🔥 NEW: Alert and redirect to signup on failure
          alert('Sign up first before logging in');
          this.router.navigate(['/signup']);
        }
      });
  }
}
