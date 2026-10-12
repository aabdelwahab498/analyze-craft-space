/**
 * Domain models for the decision-support workflow.
 * These mirror the *proposed* FastAPI contract and may change once the
 * backend schema is finalized.
 */

export type ISODate = string;

export type AnalysisStatus =
  | "draft"
  | "submitted"
  | "processing"
  | "completed"
  | "failed"
  | "awaiting_review"
  | "reviewed";

export type SectionStatus =
  | "not_started"
  | "draft"
  | "processing"
  | "completed"
  | "failed"
  | "awaiting_review";

export type DomainCategory =
  | "equipment_readiness"
  | "logistics"
  | "reliability_risk"
  | "strategic_planning"
  | "evidence_analysis"
  | "general";

export type UserRole = "administrator" | "analyst" | "reviewer";

export type Origin = "user" | "system";

export interface Evidence {
  id: string;
  title: string;
  source: string;
  sourceType: "report" | "dataset" | "publication" | "observation" | "expert_input" | "other";
  date?: ISODate;
  url?: string;
  notes?: string;
  /** "fact" = verifiable statement, "assumption" = unverified belief */
  kind: "fact" | "assumption";
  verificationStatus: "verified" | "unverified" | "disputed";
  analysisId?: string;
}

export interface Alternative {
  id: string;
  name: string;
  description: string;
  origin: Origin;
}

export interface EvaluationCriterion {
  id: string;
  name: string;
  description?: string;
  type: "benefit" | "cost";
  /** Relative weight in percent (0–100). All weights should sum to 100. */
  weight: number;
  unit?: string;
  minThreshold?: number;
}

export interface EvaluationResult {
  alternativeId: string;
  rawValues: Record<string, number | null>;
  normalizedValues: Record<string, number | null>;
  aggregateScore: number | null;
  rank: number | null;
  method: string;
}

export interface RiskItem {
  id: string;
  description: string;
  likelihood: "low" | "medium" | "high";
  impact: "low" | "medium" | "high";
  level: "low" | "medium" | "high" | "critical";
  assessmentType: "qualitative" | "statistical";
  evidenceIds: string[];
  mitigation?: string;
  owner?: string;
  status: "open" | "mitigating" | "closed";
  reviewDate?: ISODate;
}

export interface SensitivityScenario {
  id: string;
  name: string;
  weightOverrides: Record<string, number>;
  resultingRanking: string[];
  robust: boolean;
  warnings: string[];
}

export interface Recommendation {
  alternativeId: string;
  rationale: string;
  /** Explanations from an AI model must be marked as such. */
  generatedBy: "calculation" | "ai_explanation" | "analyst";
  confidenceNote?: string;
}

export interface HumanReview {
  reviewerName: string;
  decision: "approved" | "rejected" | "changes_requested";
  comments: string;
  reviewedAt: ISODate;
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  timestamp: ISODate;
  details?: string;
}

export interface Analysis {
  id: string;
  title: string;
  description: string;
  objective: string;
  category: DomainCategory;
  context?: string;
  constraints?: string;
  timeHorizon?: string;
  status: AnalysisStatus;
  author?: string;
  createdAt: ISODate;
  updatedAt: ISODate;
  evidence: Evidence[];
  alternatives: Alternative[];
  criteria: EvaluationCriterion[];
  results?: EvaluationResult[];
  risks?: RiskItem[];
  sensitivity?: SensitivityScenario[];
  recommendation?: Recommendation;
  review?: HumanReview;
  audit?: AuditEvent[];
}

export interface Report {
  analysisId: string;
  generatedAt: ISODate;
  sections: { key: string; title: string; content: string; provenance: Recommendation["generatedBy"] | "user_assumption" | "human_decision" }[];
}

export const CATEGORY_LABELS: Record<DomainCategory, string> = {
  equipment_readiness: "Equipment readiness & predictive maintenance",
  logistics: "Logistics & resource allocation",
  reliability_risk: "Reliability & operational risk",
  strategic_planning: "Strategic planning (high-level alternatives)",
  evidence_analysis: "Evidence-based analysis & documentation",
  general: "General decision support",
};
