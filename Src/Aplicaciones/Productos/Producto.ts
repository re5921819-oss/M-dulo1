export type EstadoProducto = 'Activo' | 'Inactivo';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
  estado: EstadoProducto;
  estadoEditable: string;
}

// Funciones puras: no servicios, archivos de datos ni estado global.
export function crearProducto(id: number): Producto {
  return {
    id,
    nombre: 'producto' + id,
    precio: id,
    descripcion: 'Esta es la descripcion completa de producto nuevo' + id +
      '. Es un producto de ejemplo del listado local, con precio ' + id.toFixed(2) +
      '. Estos datos permiten probar la busquedas al detalle y la edicion de su estado.',
    estado: 'Activo',
    estadoEditable: 'Activo',
  };
}

export function buscarProductos(productos: Producto[], texto: string): Producto[] {

  //se usa una expresion regular para obtener coincidencias
  const palabras = texto.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return productos.filter(producto => palabras.every(palabra =>
    producto.nombre.toLowerCase().includes(palabra)));

}

export function mezclarProductos(productos: Producto[]): Producto[] {

  const copia = [...productos];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }


  if (copia.length > 1 && copia.every((producto, i) => producto === productos[i])) {

    copia.push(copia.shift()!);

  }
  return copia;
}
