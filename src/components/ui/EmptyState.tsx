import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Pantalla vacía genérica para mostrar cuando no hay datos o hay un error.
 * Muestra un ícono, título, descripción y un botón de acción opcionales.
 * Se usa en QuarantineTable para los estados: sin datos, error de red y sin resultados de búsqueda.
 *
 * @param icon - Ícono SVG o componente a mostrar arriba del título
 * @param title - Mensaje principal (requerido)
 * @param description - Mensaje secundario descriptivo
 * @param action - Botón u otro elemento de acción (ej: reintentar, limpiar búsqueda)
 * @param className - Clases CSS adicionales
 */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      {icon && <div className="mb-4 text-gray-300">{icon}</div>}
      <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
      {description && <p className="mt-1.5 text-sm text-gray-400 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
