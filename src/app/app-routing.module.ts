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
<<<<<<< HEAD
<<<<<<< HEAD
            (m) => m.DashboardPage,
=======
            (m) => m.DashboardPage
>>>>>>> 24579fb1 (alterações porem com erros)
=======
            (m) => m.DashboardPage,
>>>>>>> 824ba258 (Finalização do sistema Mapa)
          ),
        data: { title: "Dashboard" },
      },
      {
<<<<<<< HEAD
<<<<<<< HEAD
        path: "sistemas/usuarios",
        loadComponent: () =>
          import("./pages/principal/sistemas/usuarios/usuarios.page").then(
            (m) => m.UsuariosPage,
<<<<<<< HEAD
          ),
        data: { title: "Gerenciar Usuarios" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/usuarios/criar-usuarios",
        loadComponent: () =>
          import("./pages/principal/sistemas/usuarios/sistemas/register/register.page").then(
            (m) => m.RegisterPage,
          ),
        data: { title: "Criar Usuário" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/usuarios/resetar-senha",
        loadComponent: () =>
          import("./pages/principal/sistemas/usuarios/sistemas/resetar-senha/resetar-senha.page").then(
            (m) => m.ResetarSenhaPage,
          ),
        data: { title: "Resetar Senha" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/usuarios/alterar-senha",
        loadComponent: () =>
          import("./pages/principal/sistemas/usuarios/sistemas/alterar-senha/alterar-senha.page").then(
            (m) => m.AlterarSenhaPage,
          ),
        data: { title: "Alterar Senha" },
        canMatch: [authGuard],
      },
      {
        path: "sistemas/gestao-horaria",
        loadComponent: () =>
          import("./pages/principal/sistemas/gestao-horaria/gestao-horaria.page").then(
            (m) => m.GestaoHorariaPage,
          ),
        data: { title: "Gestão Horária" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/gestao-horaria/registro-mensal",
        loadComponent: () =>
          import("./pages/principal/sistemas/gestao-horaria/sistemas/registros-mensal/registros-mensal.page").then(
            (m) => m.RegistrosMensalPage,
          ),
        data: { title: "Gestão Horária" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/gestao-horaria/gestao-banco-horas",
        loadComponent: () =>
          import("./pages/principal/sistemas/gestao-horaria/sistemas/gestao-banco-horas/gestao-banco-horas.page").then(
            (m) => m.GestaoBancoHorasPage,
          ),
        data: { title: "Gestão Banco de Horas" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/controle-horas",
        loadComponent: () =>
          import("./pages/principal/sistemas/controle-de-horas/controle-de-horas.page").then(
            (m) => m.ControleDeHorasPage,
          ),
        data: { title: "Controle de Horas" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/controle-horas/geral",
        loadComponent: () =>
          import("./pages/principal/sistemas/controle-de-horas/geral/geral.page").then(
            (m) => m.GeralPage,
          ),
        data: { title: "Controle de Horas Geral" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/controle-horas/individual",
        loadComponent: () =>
          import("./pages/principal/sistemas/controle-de-horas/individual/individual.page").then(
            (m) => m.IndividualPage,
          ),
        data: { title: "Controle de Horas Individual" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/mapa",
        loadComponent: () =>
          import("./pages/principal/sistemas/mapa/mapa.page").then(
            (m) => m.MapaPage,
          ),
        data: { title: "Gerenciar Mapa" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/mapa/criar",
        loadComponent: () =>
          import("./pages/principal/sistemas/mapa/sistemas/criar-mapa/criar-mapa.page").then(
            (m) => m.CriarMapaPage,
          ),
        data: { title: "Criar Mapa" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/mapa/editar",
        loadComponent: () =>
          import("./pages/principal/sistemas/mapa/sistemas/editar-mapa/editar-mapa.page").then(
            (m) => m.EditarMapaPage,
          ),
        data: { title: "Editar Mapa" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/mapa/buscar",
        loadComponent: () =>
          import("./pages/principal/sistemas/mapa/sistemas/buscar-mapa/buscar-mapa.page").then(
            (m) => m.BuscarMapaPage,
          ),
        data: { title: "Buscar Mapa" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/tabuleiro",
        loadComponent: () =>
          import("./pages/principal/sistemas/tabuleiro/tabuleiro.page").then(
            (m) => m.TabuleiroPage,
          ),
        data: { title: "Gerenciar Tabuleiro" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/tabuleiro/criar",
        loadComponent: () =>
          import("./pages/principal/sistemas/tabuleiro/sistemas/criar-tabuleiro/criar-tabuleiro.page").then(
            (m) => m.CriarTabuleiroPage,
          ),
        data: { title: "Criar Tabuleiro" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/tabuleiro/editar",
        loadComponent: () =>
          import("./pages/principal/sistemas/tabuleiro/sistemas/editar-tabuleiro/editar-tabuleiro.page").then(
            (m) => m.EditarTabuleiroPage,
          ),
        data: { title: "Editar Tabuleiro" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/tabuleiro/buscar",
        loadComponent: () =>
          import("./pages/principal/sistemas/tabuleiro/sistemas/buscar-tabuleiro/buscar-tabuleiro.page").then(
            (m) => m.BuscarTabuleiroPage,
          ),
        data: { title: "Buscar Tabuleiro" },
        canMatch: [authGuard],
      },
=======
        path: "sistemas/register",
=======
        path: "sistemas/usuarios",
>>>>>>> c9255fc3 (adilçao de resete senha e alteração de senha de usuario e add função de excluir horario no registro de ponto pelo sistema banco de horas e correção para resetar variaveis ao abrir componente)
        loadComponent: () =>
          import("./pages/principal/sistemas/usuarios/usuarios.page").then(
            (m) => m.UsuariosPage
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
          ),
        data: { title: "Gerenciar Usuarios" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/usuarios/criar-usuarios",
        loadComponent: () =>
          import("./pages/principal/sistemas/usuarios/sistemas/register/register.page").then(
            (m) => m.RegisterPage,
          ),
        data: { title: "Criar Usuário" },
        canMatch: [authGuard],
      },
<<<<<<< HEAD
>>>>>>> 24579fb1 (alterações porem com erros)
=======
      {
        path: "sistema/usuarios/resetar-senha",
        loadComponent: () =>
          import("./pages/principal/sistemas/usuarios/sistemas/resetar-senha/resetar-senha.page").then(
            (m) => m.ResetarSenhaPage,
          ),
        data: { title: "Resetar Senha" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/usuarios/alterar-senha",
        loadComponent: () =>
          import("./pages/principal/sistemas/usuarios/sistemas/alterar-senha/alterar-senha.page").then(
            (m) => m.AlterarSenhaPage,
          ),
        data: { title: "Alterar Senha" },
        canMatch: [authGuard],
      },
      {
        path: "sistemas/gestao-horaria",
        loadComponent: () =>
          import("./pages/principal/sistemas/gestao-horaria/gestao-horaria.page").then(
            (m) => m.GestaoHorariaPage,
          ),
        data: { title: "Gestão Horária" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/gestao-horaria/registro-mensal",
        loadComponent: () =>
          import("./pages/principal/sistemas/gestao-horaria/sistemas/registros-mensal/registros-mensal.page").then(
            (m) => m.RegistrosMensalPage,
          ),
        data: { title: "Gestão Horária" },
        canMatch: [authGuard],
      },
<<<<<<< HEAD
>>>>>>> 9db4f3cb (adição do primeiro sistema)
=======
      {
        path: "sistema/gestao-horaria/gestao-banco-horas",
        loadComponent: () =>
          import("./pages/principal/sistemas/gestao-horaria/sistemas/gestao-banco-horas/gestao-banco-horas.page").then(
            (m) => m.GestaoBancoHorasPage,
          ),
        data: { title: "Gestão Banco de Horas" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/controle-horas",
        loadComponent: () =>
          import("./pages/principal/sistemas/controle-de-horas/controle-de-horas.page").then(
            (m) => m.ControleDeHorasPage,
          ),
        data: { title: "Controle de Horas" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/controle-horas/geral",
        loadComponent: () =>
          import("./pages/principal/sistemas/controle-de-horas/geral/geral.page").then(
            (m) => m.GeralPage,
          ),
        data: { title: "Controle de Horas Geral" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/controle-horas/individual",
        loadComponent: () =>
          import("./pages/principal/sistemas/controle-de-horas/individual/individual.page").then(
            (m) => m.IndividualPage,
          ),
        data: { title: "Controle de Horas Individual" },
        canMatch: [authGuard],
      },
<<<<<<< HEAD
>>>>>>> 9f786883 (finalização e add do sistema registro mensal)
=======
      {
        path: "sistema/mapa",
        loadComponent: () =>
          import("./pages/principal/sistemas/mapa/mapa.page").then(
            (m) => m.MapaPage,
          ),
        data: { title: "Gerenciar Mapa" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/mapa/criar",
        loadComponent: () =>
          import("./pages/principal/sistemas/mapa/sistemas/criar-mapa/criar-mapa.page").then(
            (m) => m.CriarMapaPage,
          ),
        data: { title: "Criar Mapa" },
        canMatch: [authGuard],
      },
      {
        path: "sistema/mapa/editar",
        loadComponent: () =>
          import("./pages/principal/sistemas/mapa/sistemas/editar-mapa/editar-mapa.page").then(
            (m) => m.EditarMapaPage,
          ),
        data: { title: "Editar Mapa" },
        canMatch: [authGuard],
      },
<<<<<<< HEAD
>>>>>>> 28bec912 (primeiro commit do sistema quase finalizado chamado criar mapa)
=======
      {
        path: "sistema/mapa/buscar",
        loadComponent: () =>
          import("./pages/principal/sistemas/mapa/sistemas/buscar-mapa/buscar-mapa.page").then(
            (m) => m.BuscarMapaPage,
          ),
        data: { title: "Buscar Mapa" },
        canMatch: [authGuard],
      },
>>>>>>> 824ba258 (Finalização do sistema Mapa)
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
    ],
  },
  {
    path: "sistemas/:id",
    loadComponent: () =>
      import("./pages/principal/sistema-detalhe/sistema-detalhe.page").then(
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 824ba258 (Finalização do sistema Mapa)
        (m) => m.SistemaDetalhePage,
      ),
    canMatch: [authGuard],
  },
  {
    path: "**",
    redirectTo: "login",
=======
        (m) => m.SistemaDetalhePage
      ),
    canMatch: [authGuard],
  },
<<<<<<< HEAD
  { 
    path: "**", redirectTo: "login" 
>>>>>>> 24579fb1 (alterações porem com erros)
=======
  {
    path: "**",
    redirectTo: "login",
>>>>>>> 9db4f3cb (adição do primeiro sistema)
  },
];
