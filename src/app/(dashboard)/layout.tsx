import { Sidebar } from '@/components/layout/Sidebar';

/**
 * Layout compartido para las 3 pantallas del dashboard: upload, process y quarantine.
 * Dispone el Sidebar fijo a la izquierda y el contenido de la página a la derecha.
 * El contenido tiene un ancho máximo de 5xl y padding horizontal/vertical uniforme.
 * Next.js aplica este layout automáticamente a todas las rutas dentro de (dashboard).
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto px-8 py-8">{children}</div>
      </main>
    </div>
  );
}
