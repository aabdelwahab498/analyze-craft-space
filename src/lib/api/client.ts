/**
 * Centralized HTTP client for the live Qararak backend.
 * Base URL comes from VITE_QARARAK_API_URL, else the coded live URL. No secrets are stored in the browser.
 * Failed requests are surfaced as ApiError — never replaced with mock data.
 */

export type ApiErrorKind =
  | "not_configured"
  | "network"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "validation"
  | "server"
  | "unknown";

export class ApiError extends Error {
  kind: ApiErrorKind;
  status?: number | undefined;
  details?: unknown;
  constructor(kind: ApiErrorKind, message: string, status?: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
    this.details = details;
  }
}

// `||`, not `??`: an empty variable must still fall back to the live service.
const QARARAK_API_URL = import.meta.env.VITE_QARARAK_API_URL || "https://qararak-api.95-217-126-241.sslip.io";

export function getApiBaseUrl(): string | null {
  const raw = QARARAK_API_URL.trim();
  return raw ? raw.replace(/\/+$/, "") : null;
}

export function isApiConfigured(): boolean {
  return getApiBaseUrl() !== null;
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
}

export async function apiRequest<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const base = getApiBaseUrl();
  if (!base) {
    throw new ApiError(
      "not_configured",
      "No backend is configured. Set VITE_QARARAK_API_URL to connect the Qararak service.",
    );
  }

  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      method: opts.method ?? "GET",
      headers: { Accept: "application/json", ...(opts.body ? { "Content-Type": "application/json" } : {}) },
      body: opts.body ? JSON.stringify(opts.body) : null,
      credentials: "include",
      signal: opts.signal ?? null,
    });
  } catch {
    throw new ApiError("network", "The backend could not be reached. Check the connection and try again.");
  }

  if (res.ok) {
    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  }

  let details: unknown;
  try {
    details = await res.json();
  } catch {
    details = undefined;
  }
  const map: Record<number, [ApiErrorKind, string]> = {
    401: ["unauthorized", "You are not signed in or your session has expired."],
    403: ["forbidden", "You do not have permission to perform this action."],
    404: ["not_found", "The requested record was not found."],
    422: ["validation", "The backend rejected the submitted data."],
  };
  const [kind, message] =
    map[res.status] ?? (res.status >= 500 ? ["server", "The backend returned an error."] : ["unknown", `Unexpected response (${res.status}).`]);
  throw new ApiError(kind, message, res.status, details);
}
