'use client';

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CommerceRecord } from '@/types/commerce';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface DataPreviewTableProps {
  data: CommerceRecord[];
}

const PAGE_SIZE = 10;

// Columnas clave que se muestran primero en la tabla
const PRIORITY_COLUMNS = ['pc_processdate', 'pc_nomcomred', 'pc_numdoc'];

/**
 * Tabla paginada para previsualizar los registros del CSV antes de enviarlo al backend.
 * Muestra las columnas clave (pc_processdate, pc_nomcomred, pc_numdoc) primero en azul,
 * seguidas del resto de columnas detectadas dinámicamente desde el CSV.
 * Pagina los resultados en bloques de 10 filas con botones anterior/siguiente.
 * Devuelve null si no hay datos, evitando renderizarse innecesariamente.
 *
 * @param data - Array de registros parseados del CSV
 */
export function DataPreviewTable({ data }: DataPreviewTableProps) {
  const [page, setPage] = useState(1);

  const columns = useMemo(() => {
    if (data.length === 0) return [];
    const allCols = Object.keys(data[0]);
    // Prioritizar columnas del requerimiento, luego el resto
    const priority = PRIORITY_COLUMNS.filter((c) => allCols.includes(c));
    const rest = allCols.filter((c) => !PRIORITY_COLUMNS.includes(c));
    return [...priority, ...rest];
  }, [data]);

  const totalPages = Math.ceil(data.length / PAGE_SIZE);
  const paginatedData = useMemo(
    () => data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [data, page]
  );

  if (data.length === 0) return null;

  return (
    <div className="space-y-3">
      {/* Stats row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="info">
            {data.length} registros
          </Badge>
          <Badge variant="default">
            {columns.length} columnas
          </Badge>
        </div>
        {totalPages > 1 && (
          <span className="text-xs text-gray-400">
            Página {page} de {totalPages}
          </span>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 -mx-0">
        <table className="min-w-full divide-y divide-gray-100 text-sm">
          <thead>
            <tr className="bg-gray-50">
              {columns.map((col) => (
                <th
                  key={col}
                  scope="col"
                  className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider whitespace-nowrap ${
                    PRIORITY_COLUMNS.includes(col) ? 'text-blue-600' : 'text-gray-500'
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-50">
            {paginatedData.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-gray-50/70 transition-colors">
                {columns.map((col) => (
                  <td
                    key={col}
                    className="px-4 py-2.5 text-gray-700 whitespace-nowrap max-w-[200px]"
                    title={row[col]}
                  >
                    {row[col] ? (
                      <span className="truncate block">{row[col]}</span>
                    ) : (
                      <span className="text-gray-300 italic text-xs">vacío</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            leftIcon={<ChevronLeft className="h-3.5 w-3.5" />}
          >
            Anterior
          </Button>
          <span className="text-xs text-gray-500 px-2">{page} / {totalPages}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Siguiente
            <ChevronRight className="h-3.5 w-3.5 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}
