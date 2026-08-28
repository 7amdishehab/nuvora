import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { ThemeService } from '../../../core/services/theme.service';
import { ToastService } from '../../../core/services/toast.service';
import { Icon } from '../../../shared/components/icon/icon';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, Icon],
  templateUrl: './login.html',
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
export class Login {
  private readonly formBuilder = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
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
  protected readonly form = this.formBuilder.nonNullable.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  constructor() {
    const username = this.route.snapshot.queryParamMap.get('username');
    const password = this.route.snapshot.queryParamMap.get('password');
    if (username || password) {
      this.form.patchValue({ username: username ?? '', password: password ?? '' });
    }
  }

  protected useDemoAccount(): void {
    this.form.setValue({ username: 'emilys', password: 'emilyspass' });
    this.submitted.set(false);
  }

  protected login(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.triggerShake();
      return;
    }

    this.submitting.set(true);
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.toast.success('Welcome back');
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';
        this.router.navigateByUrl(returnUrl);
      },
      error: () => {
        this.submitting.set(false);
        this.triggerShake();
        this.toast.error('Unable to sign in. Check your credentials.');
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

  protected showError(controlName: 'username' | 'password'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submitted());
  }
}
