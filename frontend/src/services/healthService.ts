import { getJson, InvalidResponse } from "./api";
import type { Health } from "../types/health";

function isHealth(value: unknown): value is Health {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  return (
    data.status === "healthy" &&
    data.service === "smart-factory-api" &&
    typeof data.version === "string" &&
    !!data.version.trim() &&
    typeof data.environment === "string" &&
    !!data.environment.trim() &&
    typeof data.timestamp === "string" &&
    /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|\+00:00)$/.test(
      data.timestamp,
    ) &&
    Number.isFinite(Date.parse(data.timestamp))
  );
}
export async function getHealth(): Promise<Health> {
  const data = await getJson("/health");
  if (!isHealth(data)) throw new InvalidResponse();
  return data;
}
