import { afterEach, describe, expect, it, vi } from "vitest";

const LIVE = "https://qararak-api.95-217-126-241.sslip.io";

describe("Qararak API base URL", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("falls back to the live service when the variable is empty", async () => {
    vi.stubEnv("VITE_QARARAK_API_URL", "");
    const { getApiBaseUrl, isApiConfigured } = await import("@/lib/api/client");
    expect(getApiBaseUrl()).toBe(LIVE);
    expect(isApiConfigured()).toBe(true);
  });

  it("uses the variable when it is set", async () => {
    vi.stubEnv("VITE_QARARAK_API_URL", "https://example.test/");
    const { getApiBaseUrl } = await import("@/lib/api/client");
    expect(getApiBaseUrl()).toBe("https://example.test");
  });
});
