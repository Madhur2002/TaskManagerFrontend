import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; // 🔥 Added RouterModule
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterModule], // 🔥 Added RouterModule
  templateUrl: './signup.component.html'
})
export class SignupComponent {

  signupData = {
    name: '',
    email: '',
    password: '',
    role: 'MEMBER'
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  signup() {
    this.authService.signup(this.signupData)
      .subscribe({
        next: (res) => {
          alert('Signup Successful');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          alert('Signup Failed');
        }
      });
  }
}
