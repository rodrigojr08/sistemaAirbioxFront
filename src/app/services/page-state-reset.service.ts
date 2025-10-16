import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class PageStateResetService {
  clear(component: any) {
    if (component && typeof component.resetarVariaveis === "function") {
      component.resetarVariaveis();
    } else {
      console.warn("Componente não possui resetarVariaveis().", component);
    }
  }
}