import Papa from 'papaparse';
import type { CommerceRecord } from '@/types/commerce';

export interface ParseResult {
  data: CommerceRecord[];
  errors: Papa.ParseError[];
  meta: Papa.ParseMeta;
}

/**
 * Parsea un archivo CSV y lo convierte en un array de objetos tipados.
 * Usa PapaParse con header:true para que cada fila sea un objeto
 * donde las claves son los nombres de las columnas del CSV.
 *
 * @param file - El archivo .csv seleccionado por el usuario
 * @returns Promise con los datos parseados, errores y metadatos
 */
export function parseCSVFile(file: File): Promise<ParseResult> {
  return new Promise((resolve, reject) => {
    Papa.parse<CommerceRecord>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header: string) => header.trim(),
      complete: (results) => resolve(results as ParseResult),
      error: (error: Error) => reject(new Error(error.message)),
    });
  });
}

/**
 * Valida que el nombre del archivo cumpla el formato requerido: commerce_DDMMYYYY.csv
 * Ejemplo válido: commerce_24022025.csv
 *
 * @param fileName - Nombre del archivo a validar
 * @returns Objeto con `valid` (boolean) y `message` (string con el error si no es válido)
 */
export function validateFileName(fileName: string): { valid: boolean; message?: string } {
  const pattern = /^commerce_\d{2}\d{2}\d{4}\.csv$/;
  if (!pattern.test(fileName)) {
    return {
      valid: false,
      message: 'El archivo debe tener el formato: commerce_DDMMYYYY.csv (ej: commerce_24022025.csv)',
    };
  }
  return { valid: true };
}

/**
 * Extrae los valores únicos del campo pc_processdate de un array de registros.
 * Útil para poblar un selector con las fechas disponibles en el CSV cargado.
 * Los resultados se devuelven ordenados alfabéticamente.
 *
 * @param records - Array de registros parseados del CSV
 * @returns Array de fechas únicas ordenadas
 */
export function getUniqueProcessDates(records: CommerceRecord[]): string[] {
  const seen = new Set<string>();
  return records
    .map((r) => r.pc_processdate)
    .filter((d) => {
      if (!d || seen.has(d)) return false;
      seen.add(d);
      return true;
    })
    .sort();
}
