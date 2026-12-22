import { environment } from "../config/environment";
export class InvalidResponse extends Error {}
export async function getJson(path: string): Promise<unknown> {
  const response = await fetch(
    environment.baseUrl + environment.prefix + path,
    { signal: AbortSignal.timeout(environment.timeout), cache: "no-store" },
  );
  if (!response.ok) throw new Error("HTTP " + response.status);
  const body = await response.text();
  try {
    return JSON.parse(body);
  } catch {
    throw new InvalidResponse();
  }
}
