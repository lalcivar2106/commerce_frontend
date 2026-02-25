import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: 'h-4 w-4 border-[1.5px]',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
};

/**
 * Indicador de carga circular animado.
 * Incluye atributos de accesibilidad: role="status" y aria-label="Cargando".
 * Se usa dentro del Button (tamaño sm) y en QuarantineTable (tamaño lg).
 *
 * @param size - Tamaño del spinner: sm (16px), md (32px, default), lg (48px)
 * @param className - Clases CSS adicionales (útil para cambiar el color con text-*)
 */
export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Cargando"
      className={cn(
        'inline-block animate-spin rounded-full border-current border-t-transparent',
        sizes[size],
        className
      )}
    />
  );
}
