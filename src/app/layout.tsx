import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Commerce Manager | iRoute',
  description: 'Plataforma de carga, procesamiento y auditoría de comercios — iRoute',
};

/**
 * Layout raíz de la aplicación. Corre en el servidor (sin 'use client').
 * Configura el idioma del documento (es), aplica la fuente Inter globalmente
 * y envuelve toda la app en Providers para activar React Query y los toasts.
 * Este layout aplica a TODAS las rutas de la aplicación.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
