'use client';

import { useState, useMemo } from 'react';
import { AlertTriangle, RefreshCw, Search, X } from 'lucide-react';
import { useQuarantine } from '@/hooks/useQuarantine';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

/**
 * Tabla de registros en cuarentena con búsqueda en tiempo real y actualización manual.
 * Maneja 3 estados: cargando (spinner), error (EmptyState con reintentar) y datos (tabla).
 * El buscador filtra por nombre de comercio, número de documento, motivo y fecha de proceso.
 * El badge de conteo cambia a rojo si hay registros, verde si no hay ninguno.
 */
export function QuarantineTable() {
  const [search, setSearch] = useState('');
  const { data = [], isLoading, isError, error, refetch, isFetching } = useQuarantine();

  /**
   * Filtra los registros de cuarentena en base al texto de búsqueda.
   * Busca coincidencias parciales (case-insensitive) en los campos:
   * pc_nomcomred, pc_numdoc, motivo y pc_processdate.
   * Se recalcula solo cuando cambian los datos o el texto de búsqueda.
   */
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return data;
    return data.filter(
      (r) =>
        r.pc_nomcomred?.toLowerCase().includes(q) ||
        r.pc_numdoc?.includes(q) ||
        r.motivo?.toLowerCase().includes(q) ||
        r.pc_processdate?.includes(q)
    );
  }, [data, search]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24" aria-live="polite" aria-label="Cargando registros">
        <LoadingSpinner size="lg" className="text-blue-500" />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={<AlertTriangle className="h-10 w-10 text-red-400" />}
        title="No se pudo cargar la cuarentena"
        description={(error as Error)?.message || 'Error de conexión con el servidor'}
        action={
          <Button variant="secondary" size="sm" onClick={() => refetch()}>
            Reintentar
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, documento, motivo..."
            className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-lg text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Buscar registros en cuarentena"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5"
              aria-label="Limpiar búsqueda"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Badge variant={filtered.length > 0 ? 'error' : 'success'}>
            {filtered.length} registro{filtered.length !== 1 ? 's' : ''}
            {search && ` de ${data.length}`}
          </Badge>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => refetch()}
            isLoading={isFetching}
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            Actualizar
          </Button>
        </div>
      </div>

      {/* Table or empty */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<AlertTriangle className="h-10 w-10" />}
          title={search ? 'Sin resultados para tu búsqueda' : 'Sin registros en cuarentena'}
          description={
            search
              ? `No se encontraron coincidencias para "${search}"`
              : 'Los datos procesados no generaron errores de validación.'
          }
          action={
            search ? (
              <Button variant="ghost" size="sm" onClick={() => setSearch('')}>
                Limpiar búsqueda
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200" role="region" aria-label="Tabla de cuarentena">
          <table className="min-w-full divide-y divide-gray-100 text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th scope="col" className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  Fecha proceso
                </th>
                <th scope="col" className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Nombre comercio
                </th>
                <th scope="col" className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  N° Documento
                </th>
                <th scope="col" className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Motivo de error
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-50">
              {filtered.map((record, idx) => (
                <tr
                  key={record.id ?? idx}
                  className="hover:bg-red-50/30 transition-colors"
                >
                  <td className="px-5 py-3.5 text-gray-500 whitespace-nowrap font-mono text-xs">
                    {record.pc_processdate || <span className="text-gray-300 italic">—</span>}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-gray-900 max-w-[200px]">
                    {record.pc_nomcomred ? (
                      <span className="truncate block" title={record.pc_nomcomred}>
                        {record.pc_nomcomred}
                      </span>
                    ) : (
                      <Badge variant="error">vacío</Badge>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-gray-600 whitespace-nowrap font-mono text-xs">
                    {record.pc_numdoc ? (
                      record.pc_numdoc
                    ) : (
                      <Badge variant="error">vacío</Badge>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge variant="error" className="text-xs font-normal">
                      {record.motivo}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
