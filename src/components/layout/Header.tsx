import { ReactNode } from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

/**
 * Encabezado de página con título, subtítulo opcional y slot para acciones.
 * Se usa al inicio de cada pantalla del dashboard para identificar la sección actual.
 * Las acciones se alinean automáticamente a la derecha del título.
 *
 * @param title - Nombre de la pantalla (requerido)
 * @param subtitle - Descripción breve de la pantalla
 * @param actions - Elementos opcionales a la derecha (ej: Badge de estado)
 */
export function Header({ title, subtitle, actions }: HeaderProps) {
  return (
    <div className="flex items-start justify-between mb-7">
      <div>
        <h1 className="text-xl font-bold text-gray-900 leading-tight">{title}</h1>
        {subtitle && (
          <p className="text-sm text-gray-500 mt-1 max-w-xl">{subtitle}</p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-2 shrink-0 ml-4">{actions}</div>
      )}
    </div>
  );
}
