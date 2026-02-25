import { Header } from '@/components/layout/Header';
import { ProcessDataForm } from '@/components/process/ProcessDataForm';

/**
 * Pantalla de procesamiento de datos.
 * Página delgada que solo compone el Header y el formulario ProcessDataForm.
 * Toda la lógica de proceso vive en ProcessDataForm y commerceService.
 */
export default function ProcessPage() {
  return (
    <>
      <Header
        title="Procesar Datos"
        subtitle="Selecciona una fecha de proceso para ejecutar las validaciones sobre los registros cargados."
      />
      <div className="max-w-2xl">
        <ProcessDataForm />
      </div>
    </>
  );
}
