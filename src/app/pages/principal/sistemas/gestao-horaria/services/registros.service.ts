import { Injectable } from "@angular/core";
import { Registro } from "../models/registro.model";

@Injectable({
  providedIn: "root",
})
export class RegistrosService {
  private registros: Registro[] = [];

  setRegistros(registros: Registro[]) {
    this.registros = [...registros];
  }

  getAll(): Registro[] {
    return this.registros;
  }

  getRegistrosById(id: string): Registro[] {
    return this.registros.filter((r) => String(r.id) === String(id));
  }

  getRegistrosByIdAndData(id: string, data: string): Registro[] {
    return this.registros.filter(
      (r) => String(r.id) === String(id) && r.data === data
    );
  }

  addRegistro(registro: Registro) {
    this.registros.push(registro);
  }

  removeRegistro(registro: Registro) {
    const index = this.registros.findIndex(
      (r) =>
        r.id === registro.id &&
        r.data === registro.data &&
        r.hora === registro.hora
    );
    if (index >= 0) {
      this.registros.splice(index, 1);
    }
  }
}
