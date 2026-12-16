import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { Producto, crearProducto } from './producto';

@Component({
  selector: 'ns-producto-detalle',
  templateUrl: './producto-detalle.component.html',
  standalone: false,
})
export class ProductoDetalleComponent {
  readonly producto: Producto | null;

  constructor(ruta: ActivatedRoute, private router: RouterExtensions) {

    const id = Number(ruta.snapshot.paramMap.get('id'));
    this.producto = Number.isInteger(id) && id >= 1 && id <= 100 ? crearProducto(id) : null;

  }

  volver(): void {

    if (this.router.canGoBack()) this.router.back();
    else this.router.navigate(['/productos'], { clearHistory: true });
    
  }
}
