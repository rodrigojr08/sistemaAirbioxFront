import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

// Endpoints que NÃO devem receber Authorization
const ANON_ENDPOINTS = [/\/auth\/login$/, /\/auth\/token$/];

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // pula se for endpoint anônimo
  if (ANON_ENDPOINTS.some(rx => rx.test(req.url))) {
    return next(req);
  }

  const auth = inject(AuthService);
  const token = auth.getAccessToken();

  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(req);
};