import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { focusFirstInvalid } from '../../../core/utils/forms.utils';
import { FormField } from '../../../shared/components/form-field/form-field';

/** DummyJSON's public test account. */
const demoAccount = { username: 'emilys', password: 'emilyspass' };

@Component({
  selector: 'app-login',
  imports: [FormField, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  private readonly formBuilder = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly fromRegister = this.route.snapshot.queryParamMap.has('demo');
  protected readonly submitting = signal(false);
  protected readonly failure = signal('');
  protected readonly form = this.formBuilder.nonNullable.group({
    username: [this.fromRegister ? demoAccount.username : '', Validators.required],
    password: [this.fromRegister ? demoAccount.password : '', Validators.required],
  });

  protected useDemoAccount(): void {
    this.form.setValue(demoAccount);
    this.login();
  }

  protected login(): void {
    if (this.submitting()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      focusFirstInvalid(this.host);
      return;
    }

    this.submitting.set(true);
    this.failure.set('');
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () =>
        this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') || '/'),
      error: (error: HttpErrorResponse) => {
        this.submitting.set(false);
        this.failure.set(
          error.status === 400 || error.status === 401
            ? 'That username and password don’t match an account.'
            : 'The sign-in service could not be reached. Try again in a moment.',
        );
      },
    });
  }
}
