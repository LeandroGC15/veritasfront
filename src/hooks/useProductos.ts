"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

import {
  actualizarProducto,
  agregarProducto,
  eliminarProducto,
  getProductosSnapshot,
  subscribeProductos,
} from "@/lib/productos-store";
import type { ProductoInput } from "@/types/producto";

export function useProductos() {
  const productos = useSyncExternalStore(
    subscribeProductos,
    getProductosSnapshot,
    getProductosSnapshot,
  );

  const stats = useMemo(
    () => ({
      total: productos.length,
      valorInventario: productos.reduce((acc, producto) => acc + producto.precio * producto.stock, 0),
      stockCritico: productos.filter((producto) => producto.stock <= 5).length,
    }),
    [productos],
  );

  return {
    productos,
    stats,
  };
}

type ProductoActions = {
  createProducto: (payload: ProductoInput) => Promise<void>;
  updateProducto: (id: string, payload: ProductoInput) => Promise<void>;
  deleteProducto: (id: string) => Promise<void>;
  isProcessing: boolean;
  error: Error | null;
};

export function useProductosActions(): ProductoActions {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const run = useCallback(
    async (fn: () => Promise<void>) => {
      setIsProcessing(true);
      setError(null);
      try {
        await fn();
      } catch (err) {
        setError(err as Error);
        throw err;
      } finally {
        setIsProcessing(false);
      }
    },
    [],
  );

  const createProducto = useCallback(
    async (payload: ProductoInput) => {
      await run(() => agregarProducto(payload).then(() => {}));
    },
    [run],
  );

  const updateProducto = useCallback(
    async (id: string, payload: ProductoInput) => {
      await run(() => actualizarProducto(id, payload).then(() => {}));
    },
    [run],
  );

  const deleteProducto = useCallback(
    async (id: string) => {
      await run(() => eliminarProducto(id));
    },
    [run],
  );

  return {
    createProducto,
    updateProducto,
    deleteProducto,
    isProcessing,
    error,
  };
}

