import { type ClassValue, clsx } from 'clsx';

/**
 * Combina múltiples clases CSS de forma condicional.
 * Wrapper sobre clsx para uso con Tailwind CSS.
 * Permite pasar strings, arrays, objetos y condiciones en cualquier combinación.
 *
 * @param inputs - Clases CSS a combinar (strings, objetos, arrays)
 * @returns String con las clases combinadas
 *
 * @example
 * cn('base-class', isActive && 'active', { 'error': hasError })
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Formatea una fecha ISO a formato local en español (DD/MM/YYYY).
 * Si la fecha es inválida devuelve el string original sin modificar.
 * Si el string está vacío devuelve '-'.
 *
 * @param dateStr - Fecha en formato ISO o string de fecha
 * @returns Fecha formateada en español o el valor original si no es parseable
 */
export function formatDate(dateStr: string): string {
  if (!dateStr) return '-';
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Convierte un tamaño en bytes a una cadena legible por humanos.
 * Muestra B, KB o MB según corresponda, con un decimal de precisión.
 *
 * @param bytes - Tamaño del archivo en bytes
 * @returns String formateado (ej: "1.4 MB", "320.5 KB", "512 B")
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
