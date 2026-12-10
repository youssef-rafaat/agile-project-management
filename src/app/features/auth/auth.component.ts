import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from './services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { IResLogin } from './interfaces/ILogin.interface';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent {
  loginForm: FormGroup;
  isPasswordVisible = false;
  error!: string;

  constructor(private router: Router, private fb: FormBuilder, private authService: AuthService, private toast: ToastrService) {
    this.loginForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/
      )]]
    });
  }

  togglePasswordVisibility() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }


  onLogin() {
    this.authService.login(this.loginForm.value).subscribe({
      next: (res: IResLogin) => {
        localStorage.setItem('userToken', res.token);
      },
      error: (err) => {
        this.toast.error(err.error.message);
      },
      complete: () => {
        this.toast.success('User logged in successfully')
        this.authService.getProfile();
        this.router.navigateByUrl('/dashboard/home');
      }
    });
  }

  /**
   * Signs in to a local demo as a manager, without touching the shared API.
   * The seeded manager account on the teaching API was deactivated upstream,
   * so the manager screens (users, projects, task assignment) had no way in.
   * This sets a local token and lets DemoInterceptor answer the manager
   * endpoints with seeded data. Normal logins are untouched.
   */
  loginAsDemo() {
    const payload = {
      userId: 1,
      userName: 'Demo Manager',
      userEmail: 'demo@local',
      userGroup: 'Manager',
      role: 'Manager',
      exp: Math.floor(Date.now() / 1000) + 86400,
    };
    const token = `eyJhbGciOiJub25lIn0.${btoa(JSON.stringify(payload))}.demo`;
    localStorage.setItem('demoMode', '1');
    localStorage.setItem('userToken', token);
    localStorage.setItem('userName', 'Demo Manager');
    localStorage.setItem('userEmail', 'demo@local');
    this.authService.getProfile();
    this.toast.success('Signed in to the local demo as a manager');
    this.router.navigateByUrl('/dashboard/home');
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }


}
