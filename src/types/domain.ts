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

/** BCP-47-style language code, e.g. "ar", "en". See src/i18n/config.ts. */
export type LanguageCode = string;

export type TranslationStatus = "original" | "not_required" | "pending" | "machine_translated" | "human_verified" | "unavailable";

/** A translation linked to — never replacing — the original evidence text. */
export interface TranslatedExcerpt {
  language: LanguageCode;
  text: string;
  status: TranslationStatus;
  qualityWarning?: string | undefined;
}

export interface Evidence {
  id: string;
  title: string;
  source: string;
  sourceType: "report" | "dataset" | "publication" | "observation" | "expert_input" | "other";
  date?: ISODate | undefined;
  url?: string | undefined;
  notes?: string | undefined;
  /** "fact" = verifiable statement, "assumption" = unverified belief */
  kind: "fact" | "assumption";
  verificationStatus: "verified" | "unverified" | "disputed";
  analysisId?: string | undefined;
  sourceLanguage?: LanguageCode | undefined;
  translationStatus: TranslationStatus;
  /** Original text as extracted/entered. Always preserved. */
  originalText?: string | undefined;
  translations?: TranslatedExcerpt[] | undefined;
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
  description?: string | undefined;
  type: "benefit" | "cost";
  /** Relative weight in percent (0–100). All weights should sum to 100. */
  weight: number;
  unit?: string | undefined;
  minThreshold?: number | undefined;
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
  mitigation?: string | undefined;
  owner?: string | undefined;
  status: "open" | "mitigating" | "closed";
  reviewDate?: ISODate | undefined;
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
  confidenceNote?: string | undefined;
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
  details?: string | undefined;
}

export interface Analysis {
  id: string;
  title: string;
  description: string;
  objective: string;
  category: DomainCategory;
  context?: string | undefined;
  constraints?: string | undefined;
  timeHorizon?: string | undefined;
  status: AnalysisStatus;
  inputLanguage?: LanguageCode | undefined;
  documentLanguage?: LanguageCode | undefined;
  analysisLanguage?: LanguageCode | undefined;
  reportLanguage?: LanguageCode | undefined;
  author?: string | undefined;
  createdAt: ISODate;
  updatedAt: ISODate;
  evidence: Evidence[];
  alternatives: Alternative[];
  criteria: EvaluationCriterion[];
  results?: EvaluationResult[] | undefined;
  risks?: RiskItem[] | undefined;
  sensitivity?: SensitivityScenario[] | undefined;
  recommendation?: Recommendation | undefined;
  review?: HumanReview | undefined;
  audit?: AuditEvent[] | undefined;
}

export interface Report {
  analysisId: string;
  language: LanguageCode;
  generatedAt: ISODate;
  sections: { key: string; title: string; content: string; provenance: Recommendation["generatedBy"] | "user_assumption" | "human_decision" | "translation" }[];
}

