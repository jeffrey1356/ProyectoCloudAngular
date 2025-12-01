import { Component, inject, AfterViewInit, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BackendService } from '../../services/backend.service';
import { Mascota } from '../../models/mascota.model';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.scss'
})
export class FormularioComponent {
  private backend = inject(BackendService);
  nombre: string = '';
  raza = 0;

  grabarMascota(op: string) {
    console.log(`Ingreso al metodo`);
    let mascota = new Mascota(0, this.nombre, this.raza);
    console.log(`Asigna nombre y raza`, this.raza);
    this.backend.grabarMascota(mascota).subscribe(x => {
      console.log(`Mascota grabada: ${JSON.stringify(x)}`);
      if (x.status != 0) {
        alert(`Error al grabar Mascota: ${x.mensaje}`);
      } else {
        alert(`Mascota grabada con id: ${x.mensaje}`);
      }
      this.nombre = '';
      this.raza = 0;
    });
  }
}
