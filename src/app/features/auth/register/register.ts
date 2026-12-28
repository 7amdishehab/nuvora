import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { environment } from '../../../../environments/environment';
import { focusFirstInvalid } from '../../../core/utils/forms.utils';
import { FormField } from '../../../shared/components/form-field/form-field';

function matchingPasswords(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;
  return password && confirmPassword && password !== confirmPassword
    ? { passwordsMismatch: true }
    : null;
}

@Component({
  selector: 'app-register',
  imports: [FormField, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
})
export class Register {
  private readonly formBuilder = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly submitting = signal(false);
  protected readonly failed = signal(false);
  protected readonly form = this.formBuilder.nonNullable.group(
    {
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: matchingPasswords },
  );

  protected register(): void {
    if (this.submitting()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      focusFirstInvalid(this.host);
      return;
    }

    const { name, email, username, password } = this.form.getRawValue();
    const [firstName, ...lastName] = name.trim().split(/\s+/);
    this.submitting.set(true);
    this.failed.set(false);
    this.http
      .post(`${environment.apiUrl}/users/add`, {
        firstName,
        lastName: lastName.join(' '),
        email,
        username,
        password,
      })
      .subscribe({
        next: () => this.router.navigate(['/auth/login'], { queryParams: { demo: '' } }),
        error: () => {
          this.submitting.set(false);
          this.failed.set(true);
        },
      });
  }
}
