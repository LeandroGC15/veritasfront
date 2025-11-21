import { Cliente, ClienteInput } from "@/types/cliente";

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api").replace(/\/$/, "");

export class ApiError extends Error {
  status: number;
  payload?: unknown;

  constructor(message: string, status: number, payload?: unknown) {
    super(message);
    this.status = status;
    this.payload = payload;
  }
}

type RequestOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit;
};

function buildHeaders(custom?: HeadersInit) {
  const base: HeadersInit = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  return new Headers({
    ...base,
    ...(custom ?? {}),
  });
}

async function parseJson<T>(response: Response) {
  const text = await response.text();
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new ApiError("Respuesta inválida del servidor", response.status);
  }
}

async function request<T>(path: string, options: RequestOptions = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: buildHeaders(options.headers),
  });

  const payload = await parseJson<T>(response);

  if (!response.ok) {
    throw new ApiError(
      payload && typeof payload === "object" && "message" in payload
        ? (payload as Record<string, unknown>).message as string
        : response.statusText,
      response.status,
      payload,
    );
  }

  return payload as T;
}

export async function getClientes() {
  return request<Cliente[]>("/clientes");
}

export async function createCliente(payload: ClienteInput) {
  return request<Cliente>("/clientes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

