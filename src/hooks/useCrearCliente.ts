"use client";

import { useCallback, useState } from "react";

import { ApiError, createCliente as crearClienteApi } from "@/lib/api-client";
import { Cliente, ClienteInput } from "@/types/cliente";

type UseCrearClienteOptions = {
  onSuccess?: (cliente: Cliente) => void;
};

export function useCrearCliente({ onSuccess }: UseCrearClienteOptions = {}) {
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const createCliente = useCallback(
    async (payload: ClienteInput) => {
      setIsCreating(true);
      setError(null);

      try {
        const cliente = await crearClienteApi(payload);
        onSuccess?.(cliente);
        return cliente;
      } catch (err) {
        const apiError = err as ApiError;
        setError(apiError);
        throw apiError;
      } finally {
        setIsCreating(false);
      }
    },
    [onSuccess],
  );

  return { createCliente, isCreating, error };
}

