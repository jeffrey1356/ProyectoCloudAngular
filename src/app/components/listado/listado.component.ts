import { Component, inject, OnInit } from '@angular/core';
import { Mascota } from '../../models/mascota.model';
import { BackendService } from '../../services/backend.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listado',
  imports: [FormsModule],
  templateUrl: './listado.component.html',
  styleUrl: './listado.component.scss'
})
export class ListadoComponent implements OnInit {
  mascota: Mascota[] = [];
  private backend = inject(BackendService);
  ngOnInit(): void {
    this.backend.obtenerMascota().subscribe(x => {
      if(x.status == 0) {
        if (x.data != null) {
          this.mascota = x.data;
        }
      }
    });
  }

  borrarMascota(id: number) {
    this.backend.borrarMascota(id).subscribe(x => {
      if (x.status == 0) {
        this.mascota = this.mascota.filter(p => p.id != id);
      }
    });
  }

}
