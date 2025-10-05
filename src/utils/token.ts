import axios from "axios";

// Работа с токеном
export function SaveToken(token: string) {
  localStorage.setItem("accessToken", token);
}

export function GetToken() {
  return localStorage.getItem("accessToken");
}

// Базовый URL
export const BaseApi = import.meta.env.VITE_API_URL;

// Axios с токеном
export const AxiosS = axios.create({
  baseURL: BaseApi,
});

AxiosS.interceptors.request.use(
  (config) => {
    const token = GetToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Функция декодирования JWT без сторонних библиотек
export function decodeJwt(token: string) {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch (err) {
    return null;
  }
}
