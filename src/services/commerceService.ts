import { apiClient } from './api';
import type { ProcessResponse, QuarantineRecord, UploadResponse } from '@/types/commerce';

/**
 * Servicio de dominio Commerce.
 * Centraliza todas las llamadas HTTP relacionadas al proceso de comercios.
 * Cada método corresponde a un endpoint del backend y devuelve datos tipados.
 * Los errores son normalizados por el interceptor de apiClient antes de llegar aquí.
 */
export const commerceService = {
  /**
   * Envía el archivo CSV al backend para su inserción en la tabla commerce.
   * Usa multipart/form-data para transmitir el archivo binario.
   *
   * @param file - Archivo CSV seleccionado por el usuario
   * @returns Mensaje de confirmación y cantidad de registros insertados
   */
  uploadCSV: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await apiClient.post<UploadResponse>('/commerce/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return data;
  },

  /**
   * Ejecuta el stored procedure de validación para una fecha específica (pc_processdate).
   * Los registros que no cumplan las validaciones son movidos a commerce_quarantine.
   *
   * @param processDate - Fecha de proceso en formato ISO (YYYY-MM-DD)
   * @returns Mensaje de resultado y cantidad de registros enviados a cuarentena
   */
  processData: async (processDate: string): Promise<ProcessResponse> => {
    const { data } = await apiClient.post<ProcessResponse>('/commerce/process', {
      processDate,
    });

    return data;
  },

  /**
   * Obtiene todos los registros que no pasaron las validaciones del proceso.
   * Cada registro incluye el motivo de rechazo (campo `motivo`).
   *
   * @returns Array de registros en cuarentena con su motivo de error
   */
  getQuarantine: async (): Promise<QuarantineRecord[]> => {
    const { data } = await apiClient.get<QuarantineRecord[]>('/commerce/quarantine');
    return data;
  },
};
