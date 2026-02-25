import axios, { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

/**
 * URL base de la API. Se configura mediante variable de entorno NEXT_PUBLIC_API_URL.
 * Si no está definida, apunta al servidor local en desarrollo.
 */
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Instancia única de Axios configurada para toda la aplicación.
 * Centraliza la base URL, timeout y headers comunes.
 * Todos los servicios deben usar este cliente en lugar de crear instancias propias.
 */
export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Interceptor de request.
 * Punto de extensión para agregar el token de autenticación
 * en el header Authorization cuando se implemente el sistema de auth.
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => config,
  (error: AxiosError) => Promise.reject(error)
);

/**
 * Interceptor de response.
 * Normaliza todos los errores HTTP a instancias de Error con un mensaje legible.
 * Prioridad del mensaje: mensaje del backend → mensaje de Axios → mensaje genérico.
 * Esto garantiza que los hooks siempre reciban un Error estándar de JavaScript.
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<{ message?: string }>) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Error de conexión con el servidor';
    return Promise.reject(new Error(message));
  }
);
