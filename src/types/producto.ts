export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  codigo: string;
  precio: number;
  stock: number;
  actualizadoEn: string;
}

export type ProductoInput = Omit<Producto, "id" | "actualizadoEn">;

