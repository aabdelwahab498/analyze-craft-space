/**
 * Typed API functions for the PROPOSED analysis endpoints.
 * These contracts are not confirmed — adjust request/response types here only.
 */
import { queryOptions } from "@tanstack/react-query";
import { apiRequest, isApiConfigured } from "./client";
import type { Alternative, Analysis, HumanReview, Report } from "@/types/domain";

export type CreateAnalysisRequest = Omit<
  Analysis,
  "id" | "status" | "createdAt" | "updatedAt" | "results" | "risks" | "sensitivity" | "recommendation" | "review" | "audit" | "author"
> & {
  evidence: Omit<Analysis["evidence"][number], "id">[] | Analysis["evidence"];
};

export interface ListAnalysesResponse {
  items: Analysis[];
  total: number;
}

export interface EvaluateResponse {
  analysisId: string;
  status: Analysis["status"];
}

export type SubmitReviewRequest = Omit<HumanReview, "reviewedAt">;

const BASE = "/api/v1/analyses";

export const analysesApi = {
  create: (body: CreateAnalysisRequest) => apiRequest<Analysis>(BASE, { method: "POST", body }),
  list: () => apiRequest<ListAnalysesResponse>(BASE),
  get: (id: string) => apiRequest<Analysis>(`${BASE}/${encodeURIComponent(id)}`),
  addAlternatives: (id: string, alternatives: Omit<Alternative, "id">[]) =>
    apiRequest<Alternative[]>(`${BASE}/${encodeURIComponent(id)}/alternatives`, { method: "POST", body: { alternatives } }),
  evaluate: (id: string) => apiRequest<EvaluateResponse>(`${BASE}/${encodeURIComponent(id)}/evaluate`, { method: "POST" }),
  report: (id: string) => apiRequest<Report>(`${BASE}/${encodeURIComponent(id)}/report`),
  review: (id: string, body: SubmitReviewRequest) =>
    apiRequest<HumanReview>(`${BASE}/${encodeURIComponent(id)}/review`, { method: "POST", body }),
};

export const analysesQueries = {
  list: () =>
    queryOptions({
      queryKey: ["analyses", "list"],
      queryFn: () => analysesApi.list(),
      enabled: isApiConfigured(),
      retry: 1,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: ["analyses", "detail", id],
      queryFn: () => analysesApi.get(id),
      enabled: isApiConfigured(),
      retry: 1,
    }),
};
