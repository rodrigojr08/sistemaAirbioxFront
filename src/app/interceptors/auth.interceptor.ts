import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

const ANON_ENDPOINTS = [/\/auth\/login$/, /\/auth\/token$/];

export const authInterceptor: HttpInterceptorFn = (req, next) => {
<<<<<<< HEAD
=======
  console.log("🔍 Interceptor executou para:", req.url);

  // Pula se for endpoint anônimo
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
  if (ANON_ENDPOINTS.some(rx => rx.test(req.url))) {
    return next(req);
  }

<<<<<<< HEAD
=======
  // Lê direto do localStorage (mais estável do que inject)
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
  const token = localStorage.getItem("accessToken");
  if (token) {
    console.log("🚀 Token enviado:", token);
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  } else {
    console.warn("⚠️ Nenhum token encontrado para:", req.url);
  }

  return next(req).pipe(
    catchError(err => {
      if (err.status === 401 || err.status === 403) {
        localStorage.removeItem("accessToken");
        inject(Router).navigate(['/login']);
      }
      return throwError(() => err);
    })
  );
};