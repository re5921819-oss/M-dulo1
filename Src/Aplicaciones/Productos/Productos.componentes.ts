import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';
import { RouterExtensions } from '@nativescript/angular';
import { Application, EventData, View } from '@nativescript/core';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { 
  Producto, 
  crearProducto, 
  buscarProductos, 
  mezclarProductos 
} from './producto';

@Component({
  selector: 'ns-productos',
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.scss'],
  standalone: false,
})
export class ProductosComponent {

  animando = false;
  textoBusqueda = '';
  
  readonly productos = Array.from({ length: 100 }, (_, i) => crearProducto(i + 1));
  resultados: Producto[] = [];
  private cargado = false;
  private finNotificado = false;

  constructor(private router: RouterExtensions) {}

  cargar(): void {
    if (this.cargado) return;
    this.cargado = true;
    this.notificar('cargando');
    this.actualizarResultados();
  }

  private actualizarResultados(): void {
    this.finNotificado = false;
    const filtrados = buscarProductos(this.productos, this.textoBusqueda);


    const mismos = filtrados.length === this.resultados.length &&
      filtrados.every(producto => this.resultados.includes(producto));
    this.resultados = mezclarProductos(mismos ? this.resultados : filtrados);
    if (!this.resultados.length) this.notificar('no existen coincidencias');
  }

  async buscar(evento: EventData): Promise<void> {

    if (this.animando) return;

    const boton = evento.object as View;
    this.animando = true;

    this.actualizarResultados();

    try {
      for (const rotate of [20, 0, -20, 0]) {
        await boton.animate({ rotate, duration: 120 });
      }
    } finally {
      boton.rotate = 0;
      this.animando = false;
    }
  }

  refrescar(evento: EventData): void {

    const control = evento.object as PullToRefresh;

    try {

      this.notificar('cargando');
      this.actualizarResultados();

    } finally {
      control.refreshing = false;
    }
  }

  alFinal(): void {
    
    if (!this.resultados.length || this.finNotificado) return;
    this.finNotificado = true;
    this.notificar('se han cargado todos los productos');
  }

  verDetalle(producto: Producto): void {

    this.router.navigate(['/productos', producto.id]);

  }

  guardar(producto: Producto, campo: NgModel): void {
    
    if (!campo.valid 
      || (producto.estadoEditable !== 'Activo' && producto.estadoEditable !== 'Inactivo')) {
      this.notificar('El estado debe ser Activo o Inactivo');
      return;
    }
    producto.estado = producto.estadoEditable;
  }


  abrirMenu(): void {
    (Application.getRootView() as RadSideDrawer).showDrawer();
  }

  private notificar(texto: string): void {
    new Toasty({ text: texto }).show();
  }
  }
