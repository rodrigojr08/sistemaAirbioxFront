import { Routes } from "@angular/router";
import { MainPage } from "./pages/principal/main.page";
import { authGuard } from "./guards/auth-guard";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "login",
    pathMatch: "full",
  },
  {
    path: "login",
    loadComponent: () =>
      import("./pages/login/login.page").then((m) => m.LoginPage),
  },
  {
    path: "",
    component: MainPage,
    canActivate: [authGuard],
    children: [
      {
        path: "dashboard",
        loadComponent: () =>
          import("./pages/principal/dashboard/dashboard.page").then(
            (m) => m.DashboardPage
          ),
        data: { title: "Dashboard" },
      },
      {
        path: "sistemas/register",
        loadComponent: () =>
          import("./pages/principal/sistemas/register/register.page").then(
            (m) => m.RegisterPage
          ),
        data: { title: "Criar Usuário" },
        canMatch: [authGuard],
      },
      {
        path: "sistemas/gestao-horaria",
        loadComponent: () =>
          import(
            "./pages/principal/sistemas/gestao-horaria/gestao-horaria.page"
          ).then((m) => m.GestaoHorariaPage),
        data: { title: "Gestão Horária" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/gestao-horaria/registro-mensal",
        loadComponent: () =>
          import(
            "./pages/principal/sistemas/gestao-horaria/sistemas/registros-mensal/registros-mensal.page"
          ).then((m) => m.RegistrosMensalPage),
        data: { title: "Gestão Horária" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/gestao-horaria/gestao-banco-horas",
        loadComponent: () =>
          import("./pages/principal/sistemas/gestao-horaria/sistemas/gestao-banco-horas/gestao-banco-horas.page"
          ).then((m) => m.GestaoBancoHorasPage),
          data: {title: "Gestão Banco de Horas" },
          canMatch: [authGuard],
      },
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
    ],
  },
  {
    path: "sistemas/:id",
    loadComponent: () =>
      import("./pages/principal/sistema-detalhe/sistema-detalhe.page").then(
        (m) => m.SistemaDetalhePage
      ),
    canMatch: [authGuard],
  },
  {
    path: "**",
    redirectTo: "login",
  },
];
