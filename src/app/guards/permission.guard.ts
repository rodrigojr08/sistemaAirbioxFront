// guards/permission.guard.ts
import { inject } from "@angular/core";
import { CanMatchFn, Router } from "@angular/router";
import { AuthService } from "../services/auth.service";

export const permissionGuard: CanMatchFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const systemId = route.path ?? ""; // garante string

  if (systemId && auth.hasPermission(systemId)) {
    return true;
  }

  router.navigate(["/dashboard"]);
  return false;
};