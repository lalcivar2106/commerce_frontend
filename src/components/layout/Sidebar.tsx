'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Upload, Cpu, AlertTriangle, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    href: '/upload',
    label: 'Carga de Archivo',
    icon: Upload,
    description: 'Subir CSV commerce',
  },
  {
    href: '/process',
    label: 'Procesar Datos',
    icon: Cpu,
    description: 'Procesar por fecha',
  },
  {
    href: '/quarantine',
    label: 'Cuarentena',
    icon: AlertTriangle,
    description: 'Registros con errores',
  },
];

/**
 * Barra lateral de navegación principal del dashboard.
 * Detecta la ruta activa con usePathname() y resalta el ítem correspondiente en azul.
 * Contiene 3 secciones: logo arriba, navegación al centro y copyright abajo.
 * Los ítems de navegación están definidos en el array navItems.
 */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 bg-gray-900 flex flex-col min-h-screen shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-800">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shrink-0">
          <BarChart3 className="h-4 w-4 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-white leading-tight truncate">Commerce</p>
          <p className="text-[11px] text-gray-400 leading-tight">iRoute · Manager</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon, description }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group',
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4 shrink-0',
                  isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'
                )}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium leading-tight truncate">{label}</p>
                <p
                  className={cn(
                    'text-[11px] leading-tight truncate mt-0.5',
                    isActive ? 'text-blue-200' : 'text-gray-600 group-hover:text-gray-400'
                  )}
                >
                  {description}
                </p>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-gray-800">
        <p className="text-[11px] text-gray-600">© 2025 iRoute</p>
      </div>
    </aside>
  );
}
