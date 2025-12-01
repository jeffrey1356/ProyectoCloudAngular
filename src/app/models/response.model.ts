import { Mascota } from "./mascota.model";

export class MascotaResponse {
  status: number;
  mensaje: string;
  data: Mascota[] | null;

  constructor(status: number, message: string, data: Mascota[] | null) {
    console.log(`Ingresa a constructor`);
    this.status = status;
    this.mensaje = message;
    this.data = data;
  }
}
