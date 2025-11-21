"use client";

import { ChangeEvent, FormEvent, useCallback, useMemo, useState } from "react";

import { useClientes } from "@/hooks/useClientes";
import { useCrearCliente } from "@/hooks/useCrearCliente";
import { ClienteInput } from "@/types/cliente";

const initialForm: ClienteInput = {
  nombre: "",
  email: "",
  telefono: "",
};

const formatFecha = (fechaIso: string) =>
  new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(fechaIso));

export function ClientesDashboard() {
  const [form, setForm] = useState(initialForm);

  const { data: clientes, isLoading, error, refresh } = useClientes();

  const handleSuccess = useCallback(
    () => {
      refresh();
      setForm(initialForm);
    },
    [refresh],
  );

  const { createCliente, isCreating, error: creationError } = useCrearCliente({
    onSuccess: handleSuccess,
  });

  const stats = useMemo(
    () => ({
      total: clientes.length,
      sinTelefono: clientes.filter((cliente) => !cliente.telefono).length,
    }),
    [clientes],
  );

  const handleChange =
    (field: keyof ClienteInput) => (event: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.nombre || !form.email || !form.telefono) {
      return;
    }

    try {
      await createCliente(form);
    } catch {
      /* el hook ya actualiza el error para mostrarlo */
    }
  };

  return (
    <section className="flex flex-col gap-8 py-10">
      <header className="max-w-5xl mx-auto px-4">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Veritas Fron · Next.js + Spring Boot
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold mt-3 text-white">
          Consola de clientes conectada al backend
        </h1>
        <p className="text-slate-300 mt-2 max-w-2xl leading-relaxed">
          Usa los hooks reutilizables para hacer peticiones a través del cliente HTTP centralizado.
          El panel sincroniza el listado luego de cada creación.
        </p>
      </header>

      <div className="max-w-5xl mx-auto grid gap-6 px-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="surface p-5">
            <p className="text-sm text-slate-300">Clientes registrados</p>
            <p className="text-3xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="surface p-5">
            <p className="text-sm text-slate-300">Clientes sin teléfono</p>
            <p className="text-3xl font-bold text-white">{stats.sinTelefono}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="surface p-6 space-y-4">
            <p className="text-lg font-medium text-white">Listado de clientes</p>
            <div className="divide-y divide-white/5">
              {isLoading && (
                <p className="py-6 text-sm text-slate-400">Cargando clientes...</p>
              )}
              {!isLoading && clientes.length === 0 && (
                <p className="py-6 text-sm text-slate-400">
                  El backend aún no ha reportado clientes. Revisa la conexión.
                </p>
              )}
              {!isLoading &&
                clientes.map((cliente) => (
                  <article
                    key={cliente.id}
                    className="flex flex-col gap-1 py-3 last:pb-0"
                  >
                    <p className="text-base font-semibold">{cliente.nombre}</p>
                    <p className="text-sm text-slate-300">{cliente.email}</p>
                    <p className="text-sm text-slate-400">
                      {cliente.telefono || "Sin teléfono"} · {formatFecha(cliente.createdAt)}
                    </p>
                  </article>
                ))}
            </div>
            {error && (
              <p className="text-sm text-rose-300">
                No se pudo cargar la lista: {error.message}
              </p>
            )}
          </div>

          <div className="surface-muted p-6 space-y-4">
            <p className="text-lg font-medium text-white">Agregar cliente</p>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="text-sm text-slate-300">Nombre</span>
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange("nombre")}
                  placeholder="Ej. Claudia Ruiz"
                  className="mt-1 w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-white focus:border-sky-400 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Email</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="ejemplo@empresa.com"
                  className="mt-1 w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-white focus:border-sky-400 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Teléfono</span>
                <input
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange("telefono")}
                  placeholder="+34 600 000 000"
                  className="mt-1 w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-white focus:border-sky-400 focus:outline-none"
                />
              </label>
              {creationError && (
                <p className="text-sm text-rose-300">
                  {creationError.message}
                </p>
              )}
              <button
                type="submit"
                disabled={isCreating}
                className="w-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 disabled:opacity-60 disabled:cursor-wait transition"
              >
                {isCreating ? "Registrando..." : "Crear cliente"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

