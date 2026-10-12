import { createFileRoute } from "@tanstack/react-router";
import { GitCompareArrows } from "lucide-react";
import { BackendRequiredPage } from "@/components/common/BackendRequiredPage";

export const Route = createFileRoute("/comparison")({
  head: () => ({
    meta: [
      { title: "Alternatives Comparison — AI Decision Intelligence Platform" },
      { name: "description", content: "Criteria-by-alternative matrix with weights, trade-offs, and transparent ranking explanations." },
      { property: "og:title", content: "Alternatives Comparison — AI Decision Intelligence Platform" },
      { property: "og:description", content: "Criteria-by-alternative matrix with weights, trade-offs, and transparent ranking explanations." },
    ],
  }),
  component: () => (
    <BackendRequiredPage
      title="Alternatives comparison"
      description="Compare alternatives across weighted benefit and cost criteria. Raw values, normalized values, and aggregate scores are always shown separately — a score is a model output, not objective truth."
      icon={GitCompareArrows}
      emptyTitle="No evaluated analyses"
      emptyText="A comparison matrix appears once an analysis has been evaluated by the backend."
      columns={["Criteria × alternatives matrix", "Criterion weights", "Benefit / cost indicators", "Raw values", "Normalized values", "Aggregate score", "Ranking explanation", "Trade-offs", "Missing-data flags", "Input provenance"]}
    />
  ),
});
