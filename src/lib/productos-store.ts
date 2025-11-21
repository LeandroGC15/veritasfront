import { Producto, ProductoInput } from "@/types/producto";

const initialProducts: Producto[] = [
  {
    id: "prod-001",
    nombre: "Licencia Profesional",
    descripcion: "Cobertura completa para hasta 10 usuarios concurrentes.",
    codigo: "LIC-PRO",
    precio: 1200,
    stock: 50,
    actualizadoEn: new Date().toISOString(),
  },
  {
    id: "prod-002",
    nombre: "Soporte Premium",
    descripcion: "Horas de soporte dedicado y monitoreo 24/7.",
    codigo: "SUP-PREM",
    precio: 550,
    stock: 30,
    actualizadoEn: new Date().toISOString(),
  },
  {
    id: "prod-003",
    nombre: "Integración ERP",
    descripcion: "Conectores personalizados para los principales ERPs del mercado.",
    codigo: "INT-ERP",
    precio: 900,
    stock: 12,
    actualizadoEn: new Date().toISOString(),
  },
];

type Subscriber = () => void;

const listeners = new Set<Subscriber>();
let snapshot = initialProducts;

const productosStore = {
  getSnapshot: () => snapshot,
  subscribe: (listener: Subscriber) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  setProducts: (next: Producto[]) => {
    snapshot = next;
    listeners.forEach((listener) => listener());
  },
};

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const generateId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 9);

export function getProductosSnapshot() {
  return productosStore.getSnapshot();
}

export function subscribeProductos(listener: Subscriber) {
  return productosStore.subscribe(listener);
}

export async function agregarProducto(input: ProductoInput) {
  await pause(150);
  const now = new Date().toISOString();
  const nuevo: Producto = {
    id: generateId(),
    actualizadoEn: now,
    ...input,
  };

  productosStore.setProducts([...snapshot, nuevo]);
  return nuevo;
}

export async function actualizarProducto(id: string, input: ProductoInput) {
  await pause(100);
  const found = snapshot.find((producto) => producto.id === id);
  if (!found) {
    throw new Error("El producto no existe");
  }

  const actualizado: Producto = {
    ...found,
    ...input,
    actualizadoEn: new Date().toISOString(),
  };

  productosStore.setProducts(
    snapshot.map((producto) => (producto.id === id ? actualizado : producto)),
  );

  return actualizado;
}

export async function eliminarProducto(id: string) {
  await pause(80);
  const exists = snapshot.some((producto) => producto.id === id);
  if (!exists) {
    throw new Error("El producto no existe");
  }

  productosStore.setProducts(snapshot.filter((producto) => producto.id !== id));
}

