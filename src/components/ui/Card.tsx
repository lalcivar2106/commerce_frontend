import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
}

/**
 * Contenedor visual con fondo blanco, bordes redondeados y sombra suave.
 * Si se pasa title o actions, muestra un header separado del contenido por un borde.
 * El contenido principal siempre se renderiza en un div con padding interior.
 *
 * @param children - Contenido principal del card
 * @param title - Título opcional en el header
 * @param subtitle - Subtítulo opcional debajo del título
 * @param actions - Elemento(s) opcionales alineados a la derecha del header (ej: Badge, Button)
 * @param className - Clases CSS adicionales para el contenedor
 */
export function Card({ children, className, title, subtitle, actions }: CardProps) {
  return (
    <div className={cn('bg-white rounded-xl border border-gray-200 shadow-sm', className)}>
      {(title || actions) && (
        <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100">
          <div>
            {title && (
              <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
            )}
            {subtitle && (
              <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2 ml-4">{actions}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}
