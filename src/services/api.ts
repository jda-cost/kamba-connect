import axios from "axios";

/**
 * API client preparado para futura integração com backend REST.
 * Base URL virá de VITE_API_URL. Nesta versão MVP não é usado —
 * os services consomem dados de src/mocks/.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  timeout: 10000,
});

/** Simula latência de rede para tornar o mock realista. */
export const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));
