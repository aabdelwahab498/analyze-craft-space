import type { Alternative, DomainCategory, EvaluationCriterion, Evidence } from "@/types/domain";

export interface AnalysisDraft {
  title: string;
  description: string;
  objective: string;
  category: DomainCategory | "";
  context: string;
  constraints: string;
  timeHorizon: string;
  evidence: Evidence[];
  alternatives: Alternative[];
  criteria: EvaluationCriterion[];
}

export const emptyDraft = (): AnalysisDraft => ({
  title: "",
  description: "",
  objective: "",
  category: "",
  context: "",
  constraints: "",
  timeHorizon: "",
  evidence: [],
  alternatives: [],
  criteria: [],
});

export const newId = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random()).slice(2));

export const STEPS = [
  { key: "problem", title: "Define the problem" },
  { key: "evidence", title: "Add evidence" },
  { key: "alternatives", title: "Define alternatives" },
  { key: "criteria", title: "Evaluation criteria" },
  { key: "review", title: "Review & submit" },
] as const;

export type StepIssues = { errors: string[]; warnings: string[] };

/** Pure validation — kept outside components so it can be unit-tested. */
export function validateStep(step: number, d: AnalysisDraft): StepIssues {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (step === 0) {
    if (d.title.trim().length < 3) errors.push("Title must be at least 3 characters.");
    if (d.description.trim().length < 10) errors.push("Problem description must be at least 10 characters.");
    if (!d.objective.trim()) errors.push("Decision objective is required.");
    if (!d.category) errors.push("Select a domain or scenario category.");
    if (!d.constraints.trim()) warnings.push("No constraints recorded.");
    if (!d.timeHorizon.trim()) warnings.push("No time horizon specified.");
  }
  if (step === 1) {
    if (d.evidence.length === 0) warnings.push("No evidence added — the analysis will rely on unstated assumptions.");
    d.evidence.forEach((e, i) => {
      if (!e.title.trim()) errors.push(`Evidence #${i + 1}: title is required.`);
      if (!e.source.trim()) errors.push(`Evidence #${i + 1}: source is required.`);
      if (!e.date) warnings.push(`Evidence #${i + 1}: no date recorded.`);
      if (e.url && !/^https?:\/\/\S+$/.test(e.url)) errors.push(`Evidence #${i + 1}: URL must start with http:// or https://.`);
    });
    const assumptions = d.evidence.filter((e) => e.kind === "assumption").length;
    if (assumptions > 0) warnings.push(`${assumptions} item(s) are assumptions, not verified facts.`);
  }
  if (step === 2) {
    if (d.alternatives.length < 2) errors.push("Add at least two alternatives to compare.");
    d.alternatives.forEach((a, i) => {
      if (!a.name.trim()) errors.push(`Alternative #${i + 1}: name is required.`);
    });
    const names = d.alternatives.map((a) => a.name.trim().toLowerCase()).filter(Boolean);
    if (new Set(names).size !== names.length) errors.push("Alternative names must be unique.");
  }
  if (step === 3) {
    if (d.criteria.length === 0) errors.push("Add at least one evaluation criterion.");
    d.criteria.forEach((c, i) => {
      if (!c.name.trim()) errors.push(`Criterion #${i + 1}: name is required.`);
      if (!Number.isFinite(c.weight) || c.weight <= 0 || c.weight > 100) errors.push(`Criterion #${i + 1}: weight must be between 1 and 100.`);
    });
    const total = weightTotal(d.criteria);
    if (d.criteria.length > 0 && Math.abs(total - 100) > 0.01) errors.push(`Weights must sum to 100% (currently ${total}%).`);
  }
  return { errors, warnings };
}

export const weightTotal = (c: EvaluationCriterion[]) => Math.round(c.reduce((s, x) => s + (Number(x.weight) || 0), 0) * 100) / 100;

export function validateAll(d: AnalysisDraft) {
  return [0, 1, 2, 3].map((s) => validateStep(s, d));
}
