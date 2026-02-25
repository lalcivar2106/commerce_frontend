import { redirect } from 'next/navigation';

/**
 * La ruta raíz redirige automáticamente a la pantalla de carga.
 */
export default function HomePage() {
  redirect('/upload');
}
