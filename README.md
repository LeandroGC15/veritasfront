# Veritas Fron

Aplicación frontend con Next.js 15 (App Router, TypeScript y Tailwind CSS) que consume un backend Spring Boot a través de un cliente HTTP compartido.

## Estado

- `src/lib/api-client.ts`: abstrae el punto base de la API y encapsula `fetch`, errores y cabeceras.
- `src/hooks/useClientes.ts` y `src/hooks/useCrearCliente.ts`: hooks reutilizables para listar y generar clientes.
- `src/components/ClientesDashboard.tsx`: vista cliente que muestra estadísticas, lista y formulario con estado local.

## Variables de entorno

1. Copia `.env.example` a `.env.local`.
2. Asegúrate de que `NEXT_PUBLIC_API_BASE_URL` apunte a tu servicio Spring Boot (por ejemplo `http://localhost:8080/api`).

## Scripts útiles

```bash
npm run dev      # arranca el servidor de desarrollo en http://localhost:3000
npm run lint     # usa ESLint con las reglas base de Next.js
npm run build    # genera la aplicación lista para producción
```

## Flujo recomendado

1. Ejecuta el backend Spring Boot y confirma que responde en la URL configurada.
2. Usa el hook `useClientes` para mantener sincronizada la lista (se llama automáticamente via `refresh()`).
3. Usa `useCrearCliente` para enviar nuevos clientes y refrescar la vista automáticamente tras cada creación.
4. Adapta `src/components/ClientesDashboard.tsx` si necesitas más acciones o modales.
