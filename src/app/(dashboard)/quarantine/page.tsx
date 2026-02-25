import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { QuarantineTable } from '@/components/quarantine/QuarantineTable';

/**
 * Pantalla de registros en cuarentena.
 * Página delgada que envuelve QuarantineTable en un Card con su header descriptivo.
 * La carga de datos, búsqueda y actualización son manejadas internamente por QuarantineTable.
 */
export default function QuarantinePage() {
  return (
    <>
      <Header
        title="Registros en Cuarentena"
        subtitle="Comercios que no pasaron las validaciones del proceso. Se muestran con el motivo de rechazo."
      />
      <Card>
        <QuarantineTable />
      </Card>
    </>
  );
}
