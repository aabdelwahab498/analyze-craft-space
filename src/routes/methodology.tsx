import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/common/ui-states";
import { METHODOLOGY_STEPS } from "@/lib/methodology";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Research Methodology — AI Decision Intelligence Platform" },
      { name: "description", content: "The eight-stage explainable decision-support methodology, from problem definition to human review." },
      { property: "og:title", content: "Research Methodology — AI Decision Intelligence Platform" },
      { property: "og:description", content: "The eight-stage explainable decision-support methodology, from problem definition to human review." },
    ],
  }),
  component: Methodology,
});

function Methodology() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Research methodology"
        description="An explainable, evidence-based approach to AI-supported decision-making. The material on this page is conceptual and describes the intended workflow."
        actions={<Badge variant="outline">Conceptual</Badge>}
      />
      <ol className="grid gap-4 md:grid-cols-2">
        {METHODOLOGY_STEPS.map((s) => (
          <li key={s.n}>
            <Card className="h-full">
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 font-mono text-sm text-primary">{s.n}</span>
                <CardTitle className="text-base">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{s.text}</CardContent>
            </Card>
          </li>
        ))}
      </ol>
      <Card>
        <CardHeader><CardTitle className="text-base">Candidate evaluation techniques</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p><strong className="text-foreground">AHP</strong> (Analytic Hierarchy Process) derives criterion weights from pairwise comparisons.</p>
          <p><strong className="text-foreground">TOPSIS</strong> ranks alternatives by their distance to an ideal and anti-ideal solution.</p>
          <p>These are candidate techniques; their suitability depends on the decision context. Neither is integrated into this platform yet.</p>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        {["Research article", "References", "System architecture diagram"].map((t) => (
          <div key={t} className="rounded-lg border border-dashed p-6 text-center">
            <p className="text-sm font-medium">{t}</p>
            <p className="mt-1 text-xs text-muted-foreground">Placeholder — to be added by the research team.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
