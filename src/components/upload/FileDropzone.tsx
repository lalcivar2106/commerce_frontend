'use client';

import { useCallback, useState, useRef } from 'react';
import { Upload, FileText, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatFileSize } from '@/lib/utils';
import { validateFileName } from '@/lib/csvParser';

interface FileDropzoneProps {
  onFileSelect: (file: File) => Promise<void>;
  isLoading?: boolean;
  selectedFile?: File | null;
  onClear?: () => void;
}

/**
 * Zona de arrastrar y soltar (drag & drop) para seleccionar un archivo CSV.
 * También permite seleccionar el archivo mediante click en el área o teclado (Enter).
 * Valida la extensión .csv y el formato del nombre antes de invocar onFileSelect.
 * Muestra el error de validación inline y la información del archivo seleccionado.
 *
 * @param onFileSelect - Callback que recibe el archivo válido para procesarlo
 * @param isLoading - Deshabilita la zona mientras se parsea o sube el archivo
 * @param selectedFile - Archivo actualmente seleccionado para mostrar su info
 * @param onClear - Callback para limpiar el archivo seleccionado
 */
export function FileDropzone({
  onFileSelect,
  isLoading = false,
  selectedFile,
  onClear,
}: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Valida el archivo antes de propagarlo al padre.
   * Verifica extensión .csv y luego el formato del nombre con validateFileName.
   * Si la validación falla muestra el error y no llama a onFileSelect.
   *
   * @param file - Archivo a validar y procesar
   */
  const processFile = useCallback(
    async (file: File) => {
      setValidationError(null);

      if (!file.name.toLowerCase().endsWith('.csv')) {
        setValidationError('Solo se permiten archivos con extensión .csv');
        return;
      }

      const { valid, message } = validateFileName(file.name);
      if (!valid) {
        setValidationError(message ?? 'Nombre de archivo inválido');
        return;
      }

      await onFileSelect(file);
    },
    [onFileSelect]
  );

  /**
   * Maneja el evento de soltar un archivo sobre la zona.
   * Extrae el primer archivo del dataTransfer y lo pasa a processFile.
   */
  const handleDrop = useCallback(
    async (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) await processFile(file);
    },
    [processFile]
  );

  /**
   * Maneja la selección de archivo mediante el input nativo del navegador.
   * Resetea el input después de procesar para permitir seleccionar el mismo archivo nuevamente.
   */
  const handleInputChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) await processFile(file);
      // Reset para permitir volver a seleccionar el mismo archivo
      if (inputRef.current) inputRef.current.value = '';
    },
    [processFile]
  );

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onClick={() => !isLoading && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        aria-label="Área de carga de archivo CSV"
        className={cn(
          'relative border-2 border-dashed rounded-xl p-10 text-center',
          'transition-all duration-200 cursor-pointer',
          isDragging
            ? 'border-blue-400 bg-blue-50/50 scale-[1.01]'
            : 'border-gray-200 bg-gray-50/50 hover:border-blue-300 hover:bg-blue-50/30',
          isLoading && 'opacity-60 pointer-events-none cursor-not-allowed'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          onChange={handleInputChange}
          className="hidden"
          disabled={isLoading}
          aria-hidden="true"
        />

        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              'w-12 h-12 rounded-full flex items-center justify-center transition-colors',
              isDragging ? 'bg-blue-100' : 'bg-gray-100'
            )}
          >
            <Upload
              className={cn('h-5 w-5', isDragging ? 'text-blue-500' : 'text-gray-400')}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700">
              {isDragging ? 'Suelta el archivo aquí' : 'Arrastra el archivo o haz click'}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Formato requerido:{' '}
              <code className="bg-gray-100 px-1.5 py-0.5 rounded font-mono text-[11px]">
                commerce_DDMMYYYY.csv
              </code>
            </p>
          </div>
        </div>
      </div>

      {/* Validation error */}
      {validationError && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-3">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Selected file info */}
      {selectedFile && !validationError && (
        <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-lg px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
              {isLoading ? (
                <FileText className="h-4 w-4 text-blue-400 animate-pulse" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-blue-900 truncate">{selectedFile.name}</p>
              <p className="text-xs text-blue-500">{formatFileSize(selectedFile.size)}</p>
            </div>
          </div>
          {onClear && !isLoading && (
            <button
              onClick={(e) => { e.stopPropagation(); onClear(); }}
              className="ml-3 p-1 rounded-md text-blue-400 hover:text-blue-600 hover:bg-blue-100 transition-colors"
              aria-label="Quitar archivo seleccionado"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
