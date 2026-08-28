import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { environment } from '../../../../environments/environment';
import { ThemeService } from '../../../core/services/theme.service';
import { ToastService } from '../../../core/services/toast.service';
import { Icon } from '../../../shared/components/icon/icon';

function matchingPasswords(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;
  return password && confirmPassword && password !== confirmPassword
    ? { passwordsMismatch: true }
    : null;
}

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, Icon],
  templateUrl: './register.html',
  styles: [
    `
      @keyframes form-shake {
        0%,
        100% {
          transform: translateX(0);
        }
        25% {
          transform: translateX(-5px);
        }
        75% {
          transform: translateX(5px);
        }
      }

      .form-shake {
        animation: form-shake 300ms var(--ease-standard);
      }

      @media (prefers-reduced-motion: reduce) {
        .form-shake {
          animation: none;
        }
      }
    `,
  ],
})
export class Register {
  private readonly formBuilder = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  protected readonly theme = inject(ThemeService);

  // This panel's background is the inverse of the app theme (bg-text), so the
  // logo variant needed is the inverse of what the navbar uses.
  protected readonly logoSrc = computed(() =>
    this.theme.theme() === 'dark' ? 'logo-gold-on-light.png' : 'logo-gold-on-dark.png'
  );

  protected readonly submitted = signal(false);
  protected readonly submitting = signal(false);
  protected readonly shakeForm = signal(false);
  protected readonly passwordVisible = signal(false);
  protected readonly confirmPasswordVisible = signal(false);
  protected readonly form = this.formBuilder.nonNullable.group(
    {
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(4)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: matchingPasswords },
  );

  protected register(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.triggerShake();
      return;
    }

    const [firstName, ...lastNameParts] = this.form.controls.name.value.trim().split(/\s+/);
    this.submitting.set(true);
    this.http
      .post(`${environment.apiUrl}/users/add`, {
        firstName,
        lastName: lastNameParts.join(' '),
        email: this.form.controls.email.value,
        username: this.form.controls.username.value,
        password: this.form.controls.password.value,
      })
      .subscribe({
        next: () => {
          this.toast.success(
            'Demo simulation complete — redirecting to login with demo credentials.',
          );
          this.router.navigate(['/auth/login'], {
            queryParams: { username: 'emilys', password: 'emilyspass' },
          });
        },
        error: () => {
          this.submitting.set(false);
          this.triggerShake();
          this.toast.error('Unable to create the simulated account.');
        },
        complete: () => this.submitting.set(false),
      });
  }

  private triggerShake(): void {
    this.shakeForm.set(false);
    setTimeout(() => {
      this.shakeForm.set(true);
      setTimeout(() => this.shakeForm.set(false), 300);
    });
  }

  protected showError(
    controlName: 'name' | 'email' | 'username' | 'password' | 'confirmPassword',
  ): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submitted());
  }

  protected passwordsMismatch(): boolean {
    return (
      this.form.hasError('passwordsMismatch') &&
      (this.form.controls.confirmPassword.touched || this.submitted())
    );
  }
}
