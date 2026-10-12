import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ClipboardList, FilePlus2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ApiErrorState, EmptyState, LoadingState, StatusBadge } from "@/components/common/ui-states";
import { analysesQueries } from "@/lib/api/analyses";
import { ApiError, isApiConfigured } from "@/lib/api/client";
import { METHODOLOGY_STEPS } from "@/lib/methodology";
import { CATEGORY_LABELS } from "@/types/domain";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — AI Decision Intelligence Platform" },
      { name: "description", content: "Dashboard for explainable, evidence-based decision analyses and their review status." },
      { property: "og:title", content: "Overview — AI Decision Intelligence Platform" },
      { property: "og:description", content: "Dashboard for explainable, evidence-based decision analyses and their review status." },
    ],
  }),
  component: Overview,
});

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="mt-2 font-display text-2xl font-semibold tabular-nums">{value}</p>
      </CardContent>
    </Card>
  );
}

function Overview() {
  const q = useQuery(analysesQueries.list());
  const configured = isApiConfigured();
  const items = q.data?.items ?? [];
  const has = q.isSuccess;
  const count = (fn: (s: string) => boolean) => (has ? String(items.filter((a) => fn(a.status)).length) : "—");

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-6 rounded-xl border bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-insight">Decision support workspace</p>
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Structure decisions you can explain and defend.</h1>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Define the problem, organise evidence, compare alternatives against weighted criteria, examine risk, and submit
            the result for human review. The platform supports analysts — it does not make decisions.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link to="/analyses/new">
            <FilePlus2 /> Create new analysis
          </Link>
        </Button>
      </section>

      <section aria-label="Summary statistics">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat label="Total analyses" value={has ? String(q.data.total) : "—"} />
          <Stat label="Drafts" value={count((s) => s === "draft")} />
          <Stat label="Processing" value={count((s) => s === "submitted" || s === "processing")} />
          <Stat label="Awaiting review" value={count((s) => s === "awaiting_review")} />
        </div>
        {!has && (
          <p className="mt-2 text-xs text-muted-foreground">
            Statistics show “—” because {configured ? "data could not be loaded" : "no backend is connected"}. Nothing is estimated.
          </p>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-base">Recent analyses</CardTitle>
              <CardDescription>Latest records from the analysis service.</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/analyses">
                View all <ArrowRight />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {!configured || q.isError ? (
              <ApiErrorState error={q.error ?? new ApiError("not_configured", "")} onRetry={() => q.refetch()} />
            ) : q.isPending ? (
              <LoadingState />
            ) : items.length === 0 ? (
              <EmptyState icon={ClipboardList} title="No analyses yet" description="Create your first analysis to see it here." />
            ) : (
              <ul className="divide-y">
                {items.slice(0, 5).map((a) => (
                  <li key={a.id}>
                    <Link to="/analyses/$id" params={{ id: a.id }} className="flex items-center justify-between gap-4 py-3 hover:text-primary">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{a.title}</p>
                        <p className="truncate text-xs text-muted-foreground">{CATEGORY_LABELS[a.category]}</p>
                      </div>
                      <StatusBadge status={a.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Methodology at a glance</CardTitle>
            <CardDescription>Eight stages from problem to documented decision.</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {METHODOLOGY_STEPS.map((s) => (
                <li key={s.n} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs text-primary">{s.n}</span>
                  <div>
                    <p className="text-sm font-medium">{s.title}</p>
                    <p className="text-xs text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Button asChild variant="link" className="mt-2 px-0">
              <Link to="/methodology">Read the full methodology</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Activity records will appear here once the backend provides an audit trail. No activity is simulated.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
