'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Calendar, CheckCircle2, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { commerceService } from '@/services/commerceService';
import type { ProcessResponse } from '@/types/commerce';

const schema = z.object({
  processDate: z.string().min(1, 'Selecciona una fecha de proceso'),
});

type FormValues = z.infer<typeof schema>;

/**
 * Formulario para ejecutar el procesamiento de datos por fecha.
 * Valida con Zod que la fecha no esté vacía antes de enviar.
 * Al completar muestra un card de resultado con la cantidad de registros
 * enviados a cuarentena (rojo si > 0, verde si = 0).
 */
export function ProcessDataForm() {
  const [result, setResult] = useState<ProcessResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  /**
   * Handler del submit del formulario.
   * Llama a commerceService.processData con la fecha seleccionada.
   * Guarda el resultado en state para mostrarlo en el card de resultado.
   * Muestra toast de éxito o error según corresponda.
   *
   * @param processDate - Fecha seleccionada en el input date (formato YYYY-MM-DD)
   */
  const onSubmit = async ({ processDate }: FormValues) => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await commerceService.processData(processDate);
      setResult(response);
      toast.success('Procesamiento completado');
    } catch (error) {
      toast.error((error as Error).message || 'Error al procesar los datos');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Resetea el formulario y limpia el resultado anterior.
   * Permite al usuario iniciar una nueva consulta de procesamiento.
   */
  const handleReset = () => {
    reset();
    setResult(null);
  };

  return (
    <div className="space-y-5">
      <Card
        title="Configurar procesamiento"
        subtitle="Selecciona la fecha de proceso (campo pc_processdate) para iniciar la validación"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Date field */}
          <div>
            <label
              htmlFor="processDate"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Fecha de proceso
              <span className="text-red-500 ml-1" aria-hidden="true">*</span>
            </label>
            <div className="relative max-w-xs">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <input
                id="processDate"
                type="date"
                {...register('processDate')}
                className={`w-full pl-10 pr-4 py-2.5 border rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                  transition-colors ${
                    errors.processDate
                      ? 'border-red-400 bg-red-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                aria-describedby={errors.processDate ? 'date-error' : undefined}
              />
            </div>
            {errors.processDate && (
              <p id="date-error" role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" />
                {errors.processDate.message}
              </p>
            )}
          </div>

          {/* Info box */}
          <div className="bg-amber-50 border border-amber-100 rounded-lg px-4 py-3 text-xs text-amber-700">
            <p className="font-semibold mb-1">¿Qué hace el procesamiento?</p>
            <ul className="list-disc list-inside space-y-0.5 text-amber-600">
              <li>Valida que <code className="font-mono">pc_nomcomred</code> no esté vacío</li>
              <li>Valida que <code className="font-mono">pc_numdoc</code> sea numérico (sin letras ni caracteres especiales)</li>
              <li>Los registros inválidos se mueven a <code className="font-mono">commerce_quarantine</code></li>
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" isLoading={isLoading} size="md">
              {isLoading ? 'Procesando...' : 'Iniciar procesamiento'}
            </Button>
            {result && (
              <Button type="button" variant="ghost" size="md" onClick={handleReset}>
                Nueva consulta
              </Button>
            )}
          </div>
        </form>
      </Card>

      {/* Result card */}
      {result && (
        <Card>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900">Procesamiento finalizado</p>
              {result.message && (
                <p className="text-sm text-gray-500 mt-0.5">{result.message}</p>
              )}
              <div className="mt-3 flex items-baseline gap-2">
                <span
                  className={`text-3xl font-bold ${
                    result.quarantineCount > 0 ? 'text-red-600' : 'text-emerald-600'
                  }`}
                >
                  {result.quarantineCount}
                </span>
                <span className="text-sm text-gray-500">
                  registro{result.quarantineCount !== 1 ? 's' : ''} enviado
                  {result.quarantineCount !== 1 ? 's' : ''} a cuarentena
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
