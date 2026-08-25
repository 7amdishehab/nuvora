import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        if (error.status === 401) {
          auth.logout();
          if (!router.url.startsWith('/auth/login')) {
            router.navigate(['/auth/login'], {
              queryParams: { returnUrl: router.url }
            });
          }
        } else if (error.status === 0) {
          toast.error('Unable to connect. Check your internet connection and try again.');
        } else {
          toast.error(getErrorMessage(error));
        }
      } else {
        toast.error('Something went wrong. Please try again.');
      }

      return throwError(() => error);
    })
  );
};

function getErrorMessage(error: HttpErrorResponse): string {
  const apiError = error.error as { message?: unknown } | string | null;

  if (typeof apiError === 'string' && apiError.trim()) {
    return apiError;
  }

  if (apiError && typeof apiError === 'object' && typeof apiError.message === 'string') {
    return apiError.message;
  }

  return error.message || 'Something went wrong. Please try again.';
}
