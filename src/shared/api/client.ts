import axios, { isAxiosError } from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  timeout: 10_000, // 10 segundos.
  headers: { "Content-Type": "application/json" },
});

export const guardarToken = (token: string) => localStorage.setItem("access_token", token);
export const obtenerToken = () => localStorage.getItem("access_token");
export const eliminarToken = () => localStorage.removeItem("access_token");

// Interceptor para agregar el token en los headers de cada solicitud antes de ser enviada
api.interceptors.request.use((config) => {
  const token = obtenerToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor para borrar el token una vez vencido su tiempo y retornar a la ruta de login
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const esLogin = error.config?.url?.includes("auth/login");
    if (isAxiosError(error) && error.response?.status === 401 && !esLogin) {
      eliminarToken();
      window.location.href = `${import.meta.env.BASE_URL}auth/login`;
    }
    return Promise.reject(error);
  },
);