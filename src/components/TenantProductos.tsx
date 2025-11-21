"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";

import { useProductos, useProductosActions } from "@/hooks/useProductos";
import type { Producto } from "@/types/producto";

const initialForm: Omit<Producto, "id" | "actualizadoEn"> = {
  nombre: "",
  descripcion: "",
  codigo: "",
  precio: 0,
  stock: 0,
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);

export function TenantProductos() {
  const { productos, stats } = useProductos();
  const { createProducto, updateProducto, deleteProducto, isProcessing, error } =
    useProductosActions();

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const productosOrdenados = useMemo(
    () => [...productos].sort((a, b) => b.stock - a.stock),
    [productos],
  );

  const handleChange =
    (field: keyof typeof initialForm) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = field === "precio" || field === "stock" ? Number(event.target.value) : event.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
    };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.nombre.trim() || !form.codigo.trim()) {
      setFeedback("El nombre y código del producto son obligatorios.");
      return;
    }

    try {
      if (editingId) {
        await updateProducto(editingId, form);
        setFeedback("Producto actualizado correctamente.");
      } else {
        await createProducto(form);
        setFeedback("Producto agregado correctamente.");
      }

      resetForm();
    } catch {
      setFeedback("Ocurrió un error al procesar el producto. Intenta de nuevo.");
    }
  };

  const handleEdit = (producto: Producto) => {
    setEditingId(producto.id);
    setForm({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      codigo: producto.codigo,
      precio: producto.precio,
      stock: producto.stock,
    });
    setFeedback("Editando el producto seleccionado.");
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProducto(id);
      setFeedback("Producto eliminado.");
      if (editingId === id) {
        resetForm();
      }
    } catch {
      setFeedback("No se pudo eliminar el producto.");
    }
  };

  return (
    <section className="space-y-8">
      <header className="max-w-5xl mx-auto px-4 space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Tenan · Gestión de productos</p>
        <h1 className="text-3xl sm:text-4xl font-semibold mt-3 text-white">
          Control completo de los productos a facturar
        </h1>
        <p className="text-slate-300 max-w-3xl leading-relaxed">
          Desde aquí puedes crear, editar y eliminar productos, asignar códigos de referencia y tener visibilidad
          del inventario disponible para tu servicio de facturación.
        </p>
      </header>
      <div className="max-w-5xl mx-auto px-4">
        <div className="surface-muted border border-white/10 p-6 mt-4 flex flex-col gap-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Bienvenido, bodega</p>
          <h2 className="text-2xl font-semibold text-white">Tu panel para vender y facturar sin complicaciones</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Carga tus productos, ajusta precios y controla el stock desde un mismo lugar. Todo lo que necesitas está
            organizado en tres pasos: revisar métricas, actualizar tu catálogo y emitir facturas desde el mismo servicio
            que te proporciona el admin.
          </p>
          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em]">
            <span className="rounded-full border border-sky-500/60 px-3 py-1 text-sky-400">Crea producto</span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-white/80">Actualiza inventario</span>
            <span className="rounded-full border border-rose-500/60 px-3 py-1 text-rose-300">Activa reportes</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid gap-6 px-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="surface p-5">
            <p className="text-sm text-slate-300">Productos activos</p>
            <p className="text-3xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="surface p-5">
            <p className="text-sm text-slate-300">Valor estimado</p>
            <p className="text-3xl font-bold text-white">{formatCurrency(stats.valorInventario)}</p>
          </div>
          <div className="surface p-5">
            <p className="text-sm text-slate-300">Stock crítico</p>
            <p className="text-3xl font-bold text-white">{stats.stockCritico}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="surface p-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-lg font-medium text-white">Catálogo de productos</p>
              <p className="text-sm text-slate-400">{productos.length} registros</p>
            </div>
            <div className="divide-y divide-white/5">
              {productosOrdenados.map((producto) => (
                <article key={producto.id} className="flex flex-col gap-2 py-3 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold text-white">{producto.nombre}</p>
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{producto.codigo}</p>
                    </div>
                    <div className="flex gap-2 text-xs">
                      <button
                        type="button"
                        className="rounded-full border border-white/20 px-3 py-1 text-slate-200 hover:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        onClick={() => handleEdit(producto)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="rounded-full border border-rose-300/40 px-3 py-1 text-rose-200 hover:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500"
                        onClick={() => handleDelete(producto.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm text-slate-300">
                    <span>
                      <span className="font-semibold text-white">Precio:</span> {formatCurrency(producto.precio)}
                    </span>
                    <span>
                      <span className="font-semibold text-white">Stock:</span> {producto.stock}
                    </span>
                    <span className="text-slate-500">{producto.descripcion}</span>
                    <span className="text-slate-500">Actualizado: {new Date(producto.actualizadoEn).toLocaleString("es-ES")}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="surface-muted p-6 space-y-4">
            <p className="text-lg font-medium text-white">
              {editingId ? "Actualizar producto" : "Agregar nuevo producto"}
            </p>
            {feedback && (
              <p
                className="text-sm text-slate-200 rounded-lg border border-white/10 px-3 py-2 bg-white/5"
                role="status"
              >
                {feedback}
              </p>
            )}
            {error && (
              <p className="text-sm text-rose-300 border border-rose-500/20 rounded-lg px-3 py-2">
                {error.message}
              </p>
            )}
            <form className="space-y-3" onSubmit={handleSubmit}>
              <label className="block">
                <span className="text-sm text-slate-300">Nombre del producto</span>
                <input
                  value={form.nombre}
                  onChange={handleChange("nombre")}
                  placeholder="Paquete mensual 30 días"
                  className="mt-1 w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-white focus:border-sky-400 focus:outline-none"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Descripción</span>
                <textarea
                  value={form.descripcion}
                  onChange={handleChange("descripcion")}
                  placeholder="Incluye integraciones, soporte y licencias de uso."
                  className="mt-1 w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-white focus:border-sky-400 focus:outline-none"
                  rows={3}
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Código interno</span>
                <input
                  value={form.codigo}
                  onChange={handleChange("codigo")}
                  placeholder="FAC-RETAIL-01"
                  className="mt-1 w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-white focus:border-sky-400 focus:outline-none"
                  required
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm text-slate-300">Precio (€)</span>
                  <input
                    type="number"
                    min="0"
                    value={form.precio}
                    onChange={handleChange("precio")}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-slate-300">Stock disponible</span>
                  <input
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={handleChange("stock")}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-white focus:border-sky-400 focus:outline-none"
                  />
                </label>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="flex-1 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 disabled:opacity-60 disabled:cursor-wait transition"
                >
                  {isProcessing ? "Procesando..." : editingId ? "Actualizar" : "Crear"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-300 hover:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

