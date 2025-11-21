/**
 * Representa un cliente en el dominio de Veritas Fron.
 */
export interface Cliente {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  createdAt: string;
}

/**
 * Datos necesarios para crear un cliente nuevo desde la UI.
 */
export type ClienteInput = Omit<Cliente, "id" | "createdAt">;

