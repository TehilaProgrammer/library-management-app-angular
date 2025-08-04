import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthServiceService } from '../Service/auth.service';

export const tokenInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthServiceService);

  const isRequestAuthorized = authService.isAuthenticated && request.url.startsWith("https://localhost:7148/api/");

  if (isRequestAuthorized) {    
    const clonedRequest = request.clone({
      setHeaders: {
        Authorization: `Bearer ${localStorage.getItem("appSession")} `,
      },
    });

    return next(clonedRequest);
  }

  return next(request);
};
