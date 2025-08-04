import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SignUpModel } from '../../../Models/SignUp.model';
import { AuthServiceService } from '../../../Service/auth.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})

export class SignUpComponent {
  sign_up: SignUpModel = {
    fullName:'',
    email:'',
    password:'',
    userType:1,
    numOfChildren:0,
  };
  
  loading = false;
  error = '';
  
  constructor(
    private authService: AuthServiceService,
    private router: Router
  ) {}
  
  onSubmit(): void {
    this.loading = true;
    this.error = '';
    
    this.authService.signUp(this.sign_up)
      .subscribe({
        next: () => {
          this.router.navigate(['/listBooks']);
        },
        error: error => {
          this.error = error.message || 'Registration failed. Please try again.';
          this.loading = false;
        }
      });
  }

  updateUserType(value: string) {
    this.sign_up.userType = Number(value);
  }
}
