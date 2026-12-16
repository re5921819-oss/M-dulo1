import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from '@nativescript/angular';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { ProductosRoutingModule } from './productos-routing.module';
import { ProductosComponent } from './productos.component';
import { ProductoDetalleComponent } from './producto-detalle.component';
import { EstadoProductoDirective } from './estado-producto.directive';

registerElement('PullToRefresh', () => PullToRefresh);

@NgModule({
  imports: [NativeScriptCommonModule, FormsModule, NativeScriptFormsModule, ProductosRoutingModule],
  declarations: [ProductosComponent, ProductoDetalleComponent, EstadoProductoDirective],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProductosModule {}
