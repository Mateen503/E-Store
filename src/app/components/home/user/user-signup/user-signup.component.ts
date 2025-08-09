import { Component } from '@angular/core';
import { ReactiveFormsModule,
   FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { matchPasswords } from './validators/match-passwords.validators';
import { UserService } from '../../services/user/user.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-user-signup',
  imports: [ReactiveFormsModule,NgClass],
  templateUrl: './user-signup.component.html',
  styleUrl: './user-signup.component.css',
})
export class UserSignupComponent {
  userSignupForm: FormGroup;
  alertMessage: string = '';
  alertType: number = 0;

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.userSignupForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: [''],
      address: [''],
      city: [''],
      state: [''],
      pin: [''],
      email: ['', [Validators.required, Validators.email]],
      password: ['',Validators.required],
      confirmPassword: ['',Validators.required],
    },{
      validators: matchPasswords
    })
  }
  get firstName(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('firstName');
  }
  get lastName(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('lastName');
  }
  get address(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('address');
  }
  get city(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('city');
  }
  get state(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('state');
  }
  get pin(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('pin');
  }
  get email(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('email');
  }
  get password(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('password');
  }
  get confirmPassword(): AbstractControl<any, any> |  null {
    return this.userSignupForm.get('confirmPassword');
  }
  onSubmit(): void {
    if (this.userSignupForm.invalid) {
      this.alertMessage = 'Please fill in all fields';
      this.alertType = 1;
      this.userSignupForm.markAllAsTouched();
      return;
    }
    const {firstName, lastName, address, city, state, pin, email, password} = this.userSignupForm.value;

    const newUser = {
      firstName,
      lastName,
      address,
      city,
      state,
      pin,
      email,
      password,
    }
    this.userSignupForm.disable();

    this.userService.createUser(newUser).subscribe({
      next: (result) => {
        this.userSignupForm.enable();
        if (result.message === 'User created successfully') {
          this.alertMessage = 'User created successfully';
          this.alertType = 0;
          this.userSignupForm.reset();
        } else if (result.message === 'Email already exists') {
          this.alertMessage = 'Email already exists';
          this.alertType = 1;
        } 
      },
      error: (error) => {
        this.userSignupForm.enable();
        this.alertMessage = error.message || 'Something went wrong';
        this.alertType = 2;
      },
    });
}
}
