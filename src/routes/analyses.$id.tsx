import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState, LoadingState, PageHeader, StatusBadge } from "@/components/common/ui-states";
import { analysesQueries } from "@/lib/api/analyses";
import { ApiError, isApiConfigured } from "@/lib/api/client";
import type { Analysis, SectionStatus } from "@/types/domain";
import { CATEGORY_LABELS } from "@/types/domain";

export const Route = createFileRoute("/analyses/$id")({
  head: () => ({
    meta: [
      { title: "Analysis Details — AI Decision Intelligence Platform" },
      { name: "description", content: "Structured analysis workspace: evidence, alternatives, results, risk, sensitivity, and human review." },
      { property: "og:title", content: "Analysis Details — AI Decision Intelligence Platform" },
      { property: "og:description", content: "Structured analysis workspace with explainable results and human review." },
    ],
  }),
  component: AnalysisDetails,
});

function sections(a: Analysis): { key: string; title: string; status: SectionStatus; body: string }[] {
  const computing = a.status === "submitted" || a.status === "processing";
  const failed = a.status === "failed";
  const resultStatus = (present: boolean): SectionStatus => (present ? "completed" : failed ? "failed" : computing ? "processing" : "not_started");
  const recStatus: SectionStatus = a.recommendation ? (a.review ? "completed" : "awaiting_review") : resultStatus(false);
  return [
    { key: "summary", title: "Executive summary", status: a.recommendation ? "draft" : "not_started", body: a.recommendation ? "A recommendation exists but is not a decision until human review is recorded." : "Available after evaluation completes." },
    { key: "problem", title: "Problem definition", status: "completed", body: `${a.objective} · ${CATEGORY_LABELS[a.category]}` },
    { key: "evidence", title: "Evidence & data quality", status: a.evidence.length ? "completed" : "not_started", body: `${a.evidence.length} item(s), ${a.evidence.filter((e) => e.kind === "assumption").length} assumption(s).` },
    { key: "alternatives", title: "Alternatives", status: a.alternatives.length ? "completed" : "not_started", body: a.alternatives.map((x) => `${x.name}${x.origin === "system" ? " (system-suggested)" : ""}`).join(", ") || "None" },
    { key: "criteria", title: "Evaluation criteria", status: a.criteria.length ? "completed" : "not_started", body: a.criteria.map((c) => `${c.name} (${c.type}, ${c.weight}%)`).join(", ") || "None" },
    { key: "results", title: "Quantitative results", status: resultStatus(!!a.results?.length), body: a.results?.length ? `${a.results.length} alternatives scored via ${a.results[0]!.method}. Scores are model outputs, not objective truth.` : "No results returned by the backend." },
    { key: "risk", title: "Risk assessment", status: resultStatus(!!a.risks?.length), body: a.risks?.length ? `${a.risks.length} risk(s) registered.` : "No risks registered." },
    { key: "sensitivity", title: "Sensitivity analysis", status: resultStatus(!!a.sensitivity?.length), body: a.sensitivity?.length ? `${a.sensitivity.length} scenario(s).` : "No sensitivity scenarios computed." },
    { key: "rationale", title: "Recommendation rationale", status: recStatus, body: a.recommendation?.rationale ?? "No rationale available." },
    { key: "review", title: "Human review", status: a.review ? "completed" : a.recommendation ? "awaiting_review" : "not_started", body: a.review ? `${a.review.decision.replace("_", " ")} by ${a.review.reviewerName}` : "No review recorded." },
    { key: "audit", title: "Audit history", status: a.audit?.length ? "completed" : "not_started", body: a.audit?.length ? `${a.audit.length} event(s).` : "No audit events from the backend." },
  ];
}

function AnalysisDetails() {
  const { id } = Route.useParams();
  const q = useQuery(analysesQueries.detail(id));
  if (!isApiConfigured() || q.isError)
    return (
      <div className="space-y-6">
        <PageHeader title="Analysis details" />
        <ApiErrorState error={q.error ?? new ApiError("not_configured", "")} onRetry={() => q.refetch()} />
        <Link to="/analyses" className="text-sm text-primary hover:underline">Back to my analyses</Link>
      </div>
    );
  if (q.isPending) return <LoadingState label="Loading analysis…" />;
  const a = q.data;
  return (
    <div className="space-y-6">
      <PageHeader title={a.title} description={a.description} actions={<StatusBadge status={a.status} />} />
      <p className="text-xs text-muted-foreground">Author: {a.author ?? "unknown"} · Review: {a.review ? a.review.decision.replace("_", " ") : "not reviewed"}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {sections(a).map((s) => (
          <Card key={s.key}>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">{s.title}</CardTitle>
              <StatusBadge status={s.status} />
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{s.body}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
