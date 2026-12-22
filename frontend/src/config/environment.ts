import { version } from "../../package.json";
export const environment = {
  version,
  mode: import.meta.env.MODE,
  baseUrl: (
    import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
  ).replace(/\/+$/, ""),
  prefix: import.meta.env.VITE_API_PREFIX || "/api/v1",
  timeout: 5000,
};
