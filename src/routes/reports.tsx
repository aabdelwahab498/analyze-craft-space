import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/common/ui-states";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — AI Decision Intelligence Platform" },
      { name: "description", content: "Report layout separating calculated results, AI explanations, assumptions, and human decisions." },
      { property: "og:title", content: "Reports — AI Decision Intelligence Platform" },
      { property: "og:description", content: "Report layout separating calculated results, AI explanations, assumptions, and human decisions." },
    ],
  }),
  component: Reports,
});

const SECTIONS = [
  ["Analysis objective", "user"],
  ["Methodology", "calculation"],
  ["Data & assumptions", "user"],
  ["Alternatives considered", "user"],
  ["Criteria & weights", "user"],
  ["Evaluation results", "calculation"],
  ["Risks & limitations", "calculation"],
  ["Evidence & citations", "user"],
  ["Recommendation rationale", "ai"],
  ["Human-review status", "human"],
] as const;

const PROV = {
  user: { label: "User input / assumption", cls: "bg-secondary text-secondary-foreground" },
  calculation: { label: "Calculated result", cls: "bg-primary/10 text-primary" },
  ai: { label: "AI-generated explanation", cls: "bg-insight/15 text-insight" },
  human: { label: "Human decision", cls: "bg-success/15 text-success" },
};

function Reports() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Report template. Each section is tagged by provenance so readers can tell calculations, AI explanations, assumptions, and human decisions apart."
        actions={
          <Button disabled variant="outline" title="PDF export will be enabled once reports are generated from real data">
            <Download /> Export PDF (pending)
          </Button>
        }
      />
      <Card>
        <CardHeader className="border-b">
          <p className="font-mono text-xs text-muted-foreground">REPORT PREVIEW · TEMPLATE ONLY</p>
          <CardTitle>No analysis selected</CardTitle>
        </CardHeader>
        <CardContent className="divide-y p-0">
          {SECTIONS.map(([title, p]) => (
            <div key={title} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">Content will populate from a completed analysis.</p>
              </div>
              <span className={`w-fit rounded-full px-2 py-0.5 text-xs ${PROV[p].cls}`}>{PROV[p].label}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
