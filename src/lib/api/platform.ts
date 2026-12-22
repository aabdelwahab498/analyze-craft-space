/**
 * Endpoints for asset profiles, agents, and workflows. "confirmed" entries are
 * published by the live service; the rest are proposed. API_CONTRACT documents every proposed endpoint and is
 * the single source for the Development → API Contract page.
 */
import { queryOptions } from "@tanstack/react-query";
import { ApiError, apiRequest, isApiConfigured } from "./client";
import type { AgentDefinition, DefenseSystem, WorkflowDefinition } from "@/types/platform";

export type AgentDefinitionInput = Pick<AgentDefinition, "slug" | "name" | "description" | "purpose" | "category" | "version" | "configuration"> & {
  requestEnable: boolean;
};

const enc = encodeURIComponent;

export const platformApi = {
  health: () => apiRequest<{ status: string; version?: string }>("/health"),
  /** The live service serves asset profiles at /defense-systems today; /assets is tried first for when it is added. */
  listAssets: async () => {
    try {
      return await apiRequest<{ items: DefenseSystem[] }>("/api/v1/assets");
    } catch (e) {
      if (e instanceof ApiError && e.kind === "not_found") return apiRequest<{ items: DefenseSystem[] }>("/api/v1/defense-systems");
      throw e;
    }
  },
  listAgents: () => apiRequest<{ items: AgentDefinition[] }>("/api/v1/agents"),
  createAgent: (body: AgentDefinitionInput) => apiRequest<AgentDefinition>("/api/v1/agents", { method: "POST", body }),
  updateAgent: (id: string, body: AgentDefinitionInput) => apiRequest<AgentDefinition>(`/api/v1/agents/${enc(id)}`, { method: "PUT", body }),
  saveWorkflow: (body: WorkflowDefinition) => apiRequest<WorkflowDefinition>("/api/v1/workflows", { method: "POST", body }),
};

export const platformQueries = {
  health: () => queryOptions({ queryKey: ["health"], queryFn: platformApi.health, enabled: isApiConfigured(), retry: 1 }),
  defenseSystems: () => queryOptions({ queryKey: ["defense-systems"], queryFn: platformApi.listAssets, enabled: isApiConfigured(), retry: 1 }),
  agents: () => queryOptions({ queryKey: ["agents"], queryFn: platformApi.listAgents, enabled: isApiConfigured(), retry: 1 }),
};

export type ContractStatus = "proposed" | "confirmed";
export interface ContractEndpoint {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  purpose: string;
  status: ContractStatus;
}

/** Technical documentation (identifiers kept in English in every locale). */
export const API_CONTRACT: ContractEndpoint[] = [
  { method: "POST", path: "/api/v1/strategic-assessments", purpose: "PROPOSED ONLY: StrategicAssessment creation → StrategicAssessment; authenticated analyst + ownership required; no execution enabled", status: "proposed" },
  { method: "GET", path: "/api/v1/strategic-assessments/{id}", purpose: "PROPOSED ONLY: retrieve StrategicAssessment; owner/reviewer access required; missing persistence and verified permissions", status: "proposed" },
  { method: "GET", path: "/health", purpose: "Service health", status: "confirmed" },
  { method: "POST", path: "/api/v1/analyses", purpose: "Create analysis (CreateAnalysisRequest, incl. input/analysis/report_language)", status: "confirmed" },
  { method: "GET", path: "/api/v1/analyses", purpose: "List analyses → ListAnalysesResponse", status: "confirmed" },
  { method: "GET", path: "/api/v1/analyses/{id}", purpose: "Get analysis → Analysis", status: "confirmed" },
  { method: "POST", path: "/api/v1/analyses/{id}/alternatives", purpose: "Add alternatives", status: "confirmed" },
  { method: "POST", path: "/api/v1/analyses/{id}/evaluate", purpose: "Start evaluation → EvaluateResponse", status: "confirmed" },
  { method: "GET", path: "/api/v1/analyses/{id}/report?report_language=", purpose: "Get report → Report", status: "confirmed" },
  { method: "POST", path: "/api/v1/analyses/{id}/review", purpose: "Submit human review", status: "confirmed" },
  { method: "GET", path: "/api/v1/defense-systems", purpose: "List DefenseSystem profiles", status: "confirmed" },
  { method: "GET", path: "/api/v1/agents", purpose: "List AgentDefinition records", status: "confirmed" },
  { method: "POST", path: "/api/v1/agents", purpose: "Create AgentDefinition (audited)", status: "confirmed" },
  { method: "PUT", path: "/api/v1/agents/{id}", purpose: "Update AgentDefinition → new AgentVersion (audited)", status: "confirmed" },
  { method: "POST", path: "/api/v1/workflows", purpose: "Save WorkflowDefinition (audited)", status: "confirmed" },
];
