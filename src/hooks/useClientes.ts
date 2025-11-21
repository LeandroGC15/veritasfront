"use client";

import { useCallback, useEffect, useState } from "react";

import { ApiError, getClientes } from "@/lib/api-client";
import { Cliente } from "@/types/cliente";

export function useClientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getClientes();
      setClientes(data ?? []);
    } catch (err) {
      setError(err as ApiError);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    data: clientes,
    isLoading,
    error,
    refresh,
  };
}

