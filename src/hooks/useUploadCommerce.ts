'use client';

import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { parseCSVFile } from '@/lib/csvParser';
import { commerceService } from '@/services/commerceService';
import type { CommerceRecord } from '@/types/commerce';

interface UploadState {
  file: File | null;
  preview: CommerceRecord[];
  isParsing: boolean;
  isUploading: boolean;
  isSuccess: boolean;
}

interface UseUploadCommerceReturn extends UploadState {
  handleFileSelect: (file: File) => Promise<void>;
  handleClear: () => void;
  handleUpload: () => Promise<void>;
}

/**
 * Hook principal para el flujo de carga de CSV.
 * Maneja el estado completo del proceso: selección, parseo, previsualización y envío.
 * Emite notificaciones toast en cada paso del flujo.
 *
 * @returns Estado del flujo + handlers para interactuar desde la UI
 */
export function useUploadCommerce(): UseUploadCommerceReturn {
  const [state, setState] = useState<UploadState>({
    file: null,
    preview: [],
    isParsing: false,
    isUploading: false,
    isSuccess: false,
  });

  /**
   * Parsea el archivo CSV seleccionado y carga la previsualización.
   * Valida que el archivo tenga al menos un registro antes de continuar.
   * En caso de error muestra un toast y limpia el estado.
   *
   * @param selectedFile - Archivo CSV a parsear
   */
  const handleFileSelect = useCallback(async (selectedFile: File) => {
    setState((prev) => ({
      ...prev,
      file: selectedFile,
      preview: [],
      isSuccess: false,
      isParsing: true,
    }));

    try {
      const result = await parseCSVFile(selectedFile);

      if (result.data.length === 0) {
        toast.error('El archivo está vacío o no contiene registros válidos');
        setState((prev) => ({ ...prev, file: null, isParsing: false }));
        return;
      }

      setState((prev) => ({ ...prev, preview: result.data, isParsing: false }));
      toast.success(`${result.data.length} registros detectados`);
    } catch {
      toast.error('Error al leer el archivo CSV. Verifica el formato.');
      setState((prev) => ({ ...prev, file: null, isParsing: false }));
    }
  }, []);

  /**
   * Resetea el estado completo del formulario.
   * Limpia el archivo seleccionado, la previsualización y todos los flags de estado.
   */
  const handleClear = useCallback(() => {
    setState({ file: null, preview: [], isParsing: false, isUploading: false, isSuccess: false });
  }, []);

  /**
   * Envía el archivo CSV al backend mediante commerceService.uploadCSV.
   * Muestra toast de éxito con la cantidad de registros insertados,
   * o toast de error con el mensaje devuelto por el servidor.
   * No hace nada si no hay archivo seleccionado.
   */
  const handleUpload = useCallback(async () => {
    if (!state.file) return;

    setState((prev) => ({ ...prev, isUploading: true }));
    try {
      const response = await commerceService.uploadCSV(state.file);
      setState((prev) => ({ ...prev, isUploading: false, isSuccess: true }));
      toast.success(
        response.message || `${response.recordCount} registros insertados exitosamente`
      );
    } catch (error) {
      setState((prev) => ({ ...prev, isUploading: false }));
      toast.error((error as Error).message || 'Error al cargar el archivo');
    }
  }, [state.file]);

  return { ...state, handleFileSelect, handleClear, handleUpload };
}
