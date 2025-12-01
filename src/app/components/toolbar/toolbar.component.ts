import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-toolbar',
  imports: [],
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss'
})
export class ToolbarComponent {
  private router= inject(Router);

  irA(ruta: string) {
    console.log(`Ruta a navegar: ${ruta}`);
    this.router.navigateByUrl(`/${ruta}`);
  }
}
