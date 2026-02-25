'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, User, Eye, EyeOff, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const schema = z.object({
  username: z.string().min(1, 'El usuario es requerido'),
  password: z.string().min(1, 'La contraseña es requerida'),
});

type FormValues = z.infer<typeof schema>;

/**
 * Pantalla de inicio de sesión.
 * Valida usuario y contraseña con Zod antes del submit.
 * La autenticación actual es simulada (admin/admin) — pendiente de conectar al backend real.
 * Redirige a /upload si las credenciales son correctas, o muestra error inline si no.
 */
export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  /**
   * Handler del submit del formulario de login.
   * Simula un delay de 700ms para imitar una llamada al backend.
   * TODO: reemplazar la simulación con una llamada real a la API de autenticación.
   *
   * @param values - Valores del formulario { username, password }
   */
  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    // Simulación de autenticación — reemplazar con llamada real al backend
    await new Promise((r) => setTimeout(r, 700));
    if (values.username === 'admin' && values.password === 'admin') {
      router.push('/upload');
    } else {
      setError('root', { message: 'Usuario o contraseña incorrectos' });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header band */}
          <div className="bg-blue-600 px-8 py-6 text-center">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-lg font-bold text-white">Commerce Manager</h1>
            <p className="text-xs text-blue-200 mt-0.5">iRoute · Plataforma de gestión</p>
          </div>

          {/* Form */}
          <div className="px-8 py-7">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              {/* Root error */}
              {errors.root && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg px-4 py-3 text-center"
                >
                  {errors.root.message}
                </div>
              )}

              {/* Username */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Usuario
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    placeholder="admin"
                    {...register('username')}
                    className={`w-full pl-10 pr-4 py-2.5 border rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                      transition-colors ${errors.username ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                  />
                </div>
                {errors.username && (
                  <p role="alert" className="mt-1 text-xs text-red-600">{errors.username.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    {...register('password')}
                    className={`w-full pl-10 pr-10 py-2.5 border rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                      transition-colors ${errors.password ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p role="alert" className="mt-1 text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full mt-2" size="lg" isLoading={isLoading}>
                {isLoading ? 'Verificando...' : 'Ingresar'}
              </Button>
            </form>

            <p className="text-center text-xs text-gray-400 mt-5">
              Credenciales de prueba: <code className="bg-gray-100 px-1 rounded">admin / admin</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
