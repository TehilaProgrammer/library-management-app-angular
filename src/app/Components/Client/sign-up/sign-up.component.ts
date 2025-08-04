import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SignUpModel } from '../../../Models/SignUp.model';
import { AuthServiceService } from '../../../Service/auth.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ReactiveFormsModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})

export class SignUpComponent implements OnInit {
  sign_up: FormGroup = new FormGroup({});
  selectedUserType: number = 1;

  loading = false;
  error = '';

  constructor(
    private authService: AuthServiceService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.sign_up = new FormGroup({
      fullName: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(8)]),
      userType: new FormControl(1),
      numOfChildren: new FormControl({ value: 0, disabled: true })
    })
    this.sign_up.get('userType')?.valueChanges.subscribe(value => {
      if (value == 3) {
        this.sign_up.controls['numOfChildren'].enable();
      }
      else {
        this.sign_up.controls['numOfChildren'].disable();
        this.sign_up.controls['numOfChildren'].setValue(0);
      }
    });
  }

  onSubmit(): void {
    this.loading = true;
    this.error = '';
    this.sign_up.controls['numOfChildren'].enable();
    const formValues = this.sign_up.value;
    formValues.userType = Number(formValues.userType);
    console.log(formValues);
    this.authService.signUp(formValues)
      .subscribe({
        next: () => {
          this.router.navigate(['/listBooks']);
        },
        error: error => {
          console.log(error);
          this.error = "This email already in use."
          this.loading = false;
        }
      });
  }

  updateUserType(value: string): void {
    this.sign_up.controls['userType'].setValue(Number(value));
    if (this.sign_up.controls['userType'].value !== 3) {
      this.sign_up.controls['numOfChildren'].setValue(0);
    }
  }
}
