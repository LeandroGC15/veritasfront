"use client";

import { useMemo } from "react";

import { useProductos } from "@/hooks/useProductos";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);

export function ReportesAnalisis() {
  const { productos, stats } = useProductos();

  const ingresosEstimados = useMemo(
    () => productos.reduce((acc, producto) => acc + producto.precio * producto.stock, 0),
    [productos],
  );

  const productosPopulares = useMemo(
    () =>
      [...productos]
        .sort((a, b) => b.stock - a.stock)
        .slice(0, 3),
    [productos],
  );

  const inventarioCritico = useMemo(
    () => productos.filter((producto) => producto.stock <= 5),
    [productos],
  );

  return (
    <section className="space-y-8">
      <header className="max-w-5xl mx-auto px-4 space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Reportes · Tenan</p>
        <h1 className="text-3xl sm:text-4xl font-semibold mt-3 text-white">
          Inteligencia de facturación y análisis de productos
        </h1>
        <p className="text-slate-300 max-w-3xl leading-relaxed">
          Observa cómo evolucionan tus productos, identifica cuellos de botella en inventario y proyecta ingresos
          potenciales antes de emitir cada factura.
        </p>
      </header>

      <div className="max-w-5xl mx-auto grid gap-6 px-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="surface p-5">
            <p className="text-sm text-slate-300">Ingresos estimados</p>
            <p className="text-3xl font-bold text-white">{formatCurrency(ingresosEstimados)}</p>
            <p className="text-xs text-slate-500 mt-1">Basado en stock disponible</p>
          </div>
          <div className="surface p-5">
            <p className="text-sm text-slate-300">Valor del inventario</p>
            <p className="text-3xl font-bold text-white">{formatCurrency(stats.valorInventario)}</p>
            <p className="text-xs text-slate-500 mt-1">Actualizado cada vez que se modifica un producto</p>
          </div>
          <div className="surface p-5">
            <p className="text-sm text-slate-300">Productos críticos</p>
            <p className="text-3xl font-bold text-white">{stats.stockCritico}</p>
            <p className="text-xs text-slate-500 mt-1">Stock menor o igual a 5 unidades</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="surface p-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-lg font-medium text-white">Top productos en stock</p>
              <span className="text-sm text-slate-400">{productosPopulares.length} destacados</span>
            </div>
            <div className="space-y-3">
              {productosPopulares.map((producto) => (
                <div key={producto.id} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{producto.nombre}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{producto.codigo}</p>
                  </div>
                  <div className="text-right text-sm text-slate-300">
                    <p>{formatCurrency(producto.precio)}</p>
                    <p className="text-xs text-slate-500">{producto.stock} unidades</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface p-6 space-y-4">
            <p className="text-lg font-medium text-white">Inventario con alerta</p>
            {inventarioCritico.length === 0 ? (
              <p className="text-sm text-slate-400">Todos los productos tienen stock saludable.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {inventarioCritico.map((producto) => (
                  <div key={producto.id} className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3">
                    <p className="font-semibold text-white">{producto.nombre}</p>
                    <p className="text-sm text-slate-300">
                      {producto.stock} unidades restantes · {formatCurrency(producto.precio)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="surface p-6 space-y-4">
          <p className="text-lg font-medium text-white">Distribución de precios</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {["Bajo", "Medio", "Alto"].map((slot, index) => {
              const rangoStart = index * 500;
              const rangoEnd = rangoStart + 500;
              const count = productos.filter(
                (producto) => producto.precio >= rangoStart && producto.precio < rangoEnd,
              ).length;

              return (
                <div key={slot} className="rounded-lg border border-white/10 p-3">
                  <p className="text-sm text-slate-300">{slot}</p>
                  <p className="text-2xl font-bold text-white">{count}</p>
                  <p className="text-xs text-slate-500">
                    €{rangoStart} - €{rangoEnd}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

