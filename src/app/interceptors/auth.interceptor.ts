import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

const ANON_ENDPOINTS = [/\/auth\/login$/, /\/auth\/token$/];

export const authInterceptor: HttpInterceptorFn = (req, next) => {
<<<<<<< HEAD
<<<<<<< HEAD
=======
  console.log("🔍 Interceptor executou para:", req.url);

  // Pula se for endpoint anônimo
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
  if (ANON_ENDPOINTS.some(rx => rx.test(req.url))) {
    return next(req);
  }

<<<<<<< HEAD
<<<<<<< HEAD
=======
  // Lê direto do localStorage (mais estável do que inject)
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
  const token = localStorage.getItem("accessToken");
  if (token) {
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