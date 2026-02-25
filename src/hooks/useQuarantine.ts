'use client';

import { useQuery } from '@tanstack/react-query';
import { commerceService } from '@/services/commerceService';

/** Clave única de la query para identificarla en la caché de React Query. */
export const QUARANTINE_QUERY_KEY = ['quarantine'] as const;

/**
 * Hook para obtener y cachear los registros en cuarentena.
 * Usa React Query para manejar el estado de carga, error y datos automáticamente.
 * Los datos se consideran frescos durante 30 segundos antes de re-fetching.
 * Reintenta la petición hasta 2 veces si falla.
 *
 * @returns Objeto con { data, isLoading, isError, error, refetch, isFetching }
 */
export function useQuarantine() {
  return useQuery({
    queryKey: QUARANTINE_QUERY_KEY,
    queryFn: commerceService.getQuarantine,
    staleTime: 30_000,
    retry: 2,
  });
}
