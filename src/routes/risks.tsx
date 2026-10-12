import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { BackendRequiredPage } from "@/components/common/BackendRequiredPage";

export const Route = createFileRoute("/risks")({
  head: () => ({
    meta: [
      { title: "Risk Assessment — AI Decision Intelligence Platform" },
      { name: "description", content: "Risk register with likelihood, impact, evidence, mitigation, and review dates." },
      { property: "og:title", content: "Risk Assessment — AI Decision Intelligence Platform" },
      { property: "og:description", content: "Risk register with likelihood, impact, evidence, mitigation, and review dates." },
    ],
  }),
  component: () => (
    <BackendRequiredPage
      title="Risk assessment"
      description="Each risk is labelled as a qualitative judgement or a statistically calculated estimate. No probabilities are invented."
      icon={ShieldAlert}
      emptyTitle="Risk register is empty"
      emptyText="Risks will be listed once recorded against an analysis."
      columns={["Description", "Likelihood", "Impact", "Risk level", "Qualitative / statistical", "Supporting evidence", "Mitigation", "Owner / reviewer", "Status", "Review date"]}
    />
  ),
});
