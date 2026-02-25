'use client';

import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

/**
 * Componente cliente que provee contextos globales a toda la aplicación.
 * Existe como archivo separado porque layout.tsx corre en el servidor y no puede
 * usar hooks ni contextos de cliente directamente.
 *
 * Provee:
 * - QueryClientProvider: habilita useQuery y useMutation en todos los componentes hijos
 * - Toaster: renderiza las notificaciones toast en la esquina superior derecha
 *
 * El QueryClient se crea con useState para evitar que se reinicie en cada render.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,      // 1 minuto
            gcTime: 5 * 60_000,     // 5 minutos en caché
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        position="top-right"
        gutter={8}
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1e293b',
            color: '#f8fafc',
            fontSize: '13px',
            borderRadius: '10px',
            padding: '12px 16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          },
          success: {
            iconTheme: { primary: '#22c55e', secondary: '#f0fdf4' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#fef2f2' },
          },
        }}
      />
    </QueryClientProvider>
  );
}
