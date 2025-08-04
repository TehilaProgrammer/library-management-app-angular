import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServiceService } from '../../../Service/auth.service';
import { LogIn } from '../../../Models/LogIn.model';
import { Client } from '../../../Models/Client.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { strongPasswordValidator } from '../strong-password-valiadtor'

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ReactiveFormsModule],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css'
})
export class SignInComponent implements OnInit {
  sign_in!: FormGroup

  loading = false;
  error = '';

  constructor(
    private authService: AuthServiceService,
    private router: Router
  ) { }
  ngOnInit(): void {
    this.sign_in = new FormGroup({
      email: new FormControl('', Validators.required),
      password: new FormControl('', [Validators.required, Validators.minLength(8)])
    })
  }

  onSubmit(): void {
    this.loading = true;
    this.error = '';

    this.authService.signIn(this.sign_in.value)
      .subscribe({
        next: (response) => {
          console.log(response);
          localStorage.setItem('currentUser', JSON.stringify(response.currClient));
            this.authService.signInClient=response.currClient;
            console.log(response.currClient.userType == 4);
            if (response.currClient.userType == 4) {
              this.authService.isLibrarian = true;
              this.router.navigate(['/orderList']);
            }
            else 
                this.router.navigate(['/listBooks']);
        },
        error: error => {
          if (error.status == 404) {
            this.error = "This client not found please try again"
          }
          else if (error.status == 401) {
            this.error = "Incorrect password"
          }
          this.loading = false;
        }
      });
  }
}
