import type { ApiErrorEnvelope, ApiSuccess } from "./types";

export class ApiRequestError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export function getApiBaseUrl(): string {
  return (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");
}

function buildUrl(path: string, params?: Record<string, string | undefined | null>): string {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value != null && value !== "") qs.set(key, value);
  }
  const query = qs.toString();
  const pathWithQuery = `${path.startsWith("/") ? path : `/${path}`}${query ? `?${query}` : ""}`;
  const base = getApiBaseUrl();
  if (!base) return pathWithQuery;
  return `${base}${pathWithQuery}`;
}

async function parseJsonResponse(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return { raw: text };
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

export async function parseSuccessData<T>(res: Response): Promise<T> {
  const body = await parseJsonResponse(res);
  const statusStr = isRecord(body) && typeof body.status === "string" ? body.status : undefined;
  const message = isRecord(body) && typeof body.message === "string" ? body.message : res.statusText;

  if (!res.ok || statusStr === "error") {
    throw new ApiRequestError(res.ok ? 400 : res.status, message || `Request failed (${res.status})`);
  }

  if (statusStr !== "success") {
    throw new ApiRequestError(res.status, message || "Unexpected response shape");
  }

  const data = (body as ApiSuccess<T>).data;
  return data as T;
}

export async function apiGet<T>(path: string, params?: Record<string, string | undefined | null>): Promise<T> {
  const res = await fetch(buildUrl(path, params), { method: "GET" });
  return parseSuccessData<T>(res);
}

export async function apiPost<T, B = unknown>(path: string, body: B): Promise<T> {
  const res = await fetch(buildUrl(path), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return parseSuccessData<T>(res);
}

export function isApiErrorEnvelope(v: unknown): v is ApiErrorEnvelope {
  return isRecord(v) && v.status === "error" && typeof v.message === "string";
}
