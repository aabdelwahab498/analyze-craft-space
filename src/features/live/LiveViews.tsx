import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ApiErrorState, EmptyState, LoadingState } from "@/components/common/ui-states";
import { analysesQueries } from "@/lib/api/analyses";
import { useI18n } from "@/i18n";
import type { Analysis, LanguageCode, Report } from "@/types/domain";

type Prov = "user" | "calculation" | "ai" | "translation" | "human";
const PROV_OF: Record<Report["sections"][number]["provenance"], Prov> = {
  calculation: "calculation",
  ai_explanation: "ai",
  analyst: "user",
  user_assumption: "user",
  human_decision: "human",
  translation: "translation",
};
const PROV_CLS: Record<Prov, string> = {
  user: "bg-secondary text-secondary-foreground",
  calculation: "bg-primary/10 text-primary",
  ai: "bg-insight/15 text-insight",
  translation: "bg-warning/15 text-warning-foreground dark:text-warning",
  human: "bg-success/15 text-success",
};

/** Ranked alternatives of one analysis, straight from the service's evaluation results. */
export function RankingTable({ a }: { a: Analysis }) {
  const { t, formatNumber } = useI18n();
  const results = [...(a.results ?? [])].sort((x, y) => (x.rank ?? Infinity) - (y.rank ?? Infinity));
  if (results.length === 0) return <p className="text-sm text-muted-foreground">{t("live.notEvaluated")}</p>;
  const name = (id: string) => a.alternatives.find((x) => x.id === id)?.name ?? id;
  const num = (v: number | null | undefined) => (v === null || v === undefined ? "—" : formatNumber(v));
  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-start">{t("live.rank")}</TableHead>
              <TableHead className="text-start">{t("live.alternative")}</TableHead>
              {a.criteria.map((c) => (
                <TableHead key={c.id} className="text-start"><bdi>{c.name}</bdi> <span className="font-normal text-muted-foreground">({c.weight}%)</span></TableHead>
              ))}
              <TableHead className="text-start">{t("live.score")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {results.map((r) => (
              <TableRow key={r.alternativeId}>
                <TableCell className="font-mono tabular-nums">{num(r.rank)}</TableCell>
                <TableCell className="font-medium">
                  <bdi>{name(r.alternativeId)}</bdi>
                  {a.recommendation?.alternativeId === r.alternativeId && (
                    <span className="ms-2 whitespace-nowrap rounded-full bg-primary/10 px-2 py-0.5 text-xs font-normal text-primary">{t("live.rankedFirst")}</span>
                  )}
                </TableCell>
                {a.criteria.map((c) => (
                  <TableCell key={c.id} className="tabular-nums text-muted-foreground">{num(r.rawValues[c.id])}</TableCell>
                ))}
                <TableCell className="font-semibold tabular-nums">{num(r.aggregateScore)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {a.recommendation && <p className="text-sm" dir="auto">{a.recommendation.rationale}</p>}
      <p className="text-xs text-muted-foreground">{t("live.scoreNote")}</p>
    </div>
  );
}

/** Report sections for one analysis; a failure stays inline with Retry. */
export function ReportSections({ id, language }: { id: string; language?: LanguageCode | undefined }) {
  const { t, formatDate } = useI18n();
  const q = useQuery(analysesQueries.report(id, language));
  if (q.isPending) return <LoadingState />;
  if (q.isError) return <ApiErrorState error={q.error} onRetry={() => q.refetch()} className="m-4" />;
  if (q.data.sections.length === 0) return <p className="px-6 py-4 text-sm text-muted-foreground">{t("live.reportEmpty")}</p>;
  return (
    <div className="divide-y">
      {q.data.sections.map((s) => {
        const p = PROV_OF[s.provenance] ?? "user";
        return (
          <div key={s.key} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-medium" dir="auto">{s.title}</p>
              <p className="mt-1 text-sm text-muted-foreground" dir="auto">{s.content}</p>
            </div>
            <span className={`w-fit shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs ${PROV_CLS[p]}`}>{t(`reports.prov.${p}`)}</span>
          </div>
        );
      })}
      <p className="px-6 py-3 text-xs text-muted-foreground">{t("live.generatedAt", { date: formatDate(q.data.generatedAt) })}</p>
    </div>
  );
}

function AnalysisLink({ a }: { a: Analysis }) {
  return (
    <Link to="/analyses/$id" params={{ id: a.id }} className="text-primary hover:underline">
      <bdi>{a.title}</bdi>
    </Link>
  );
}

/** Live content for the comparison, risk and evidence workspaces, read from the analyses list. */
export function LiveWorkspace({ ns, icon, emptyAction }: { ns: "comparison" | "risks" | "evidenceLib"; icon: LucideIcon; emptyAction?: ReactNode }) {
  const { t } = useI18n();
  const q = useQuery(analysesQueries.list());
  if (q.isPending) return <LoadingState />;
  if (q.isError) return <ApiErrorState error={q.error} onRetry={() => q.refetch()} />;
  const items = q.data.items;
  const empty = <EmptyState icon={icon} title={t(`${ns}.emptyTitle`)} description={t(`${ns}.emptyText`)} action={emptyAction} />;

  if (ns === "comparison") {
    const evaluated = items.filter((a) => a.results?.length);
    if (evaluated.length === 0) return empty;
    return (
      <div className="space-y-4">
        {evaluated.map((a) => (
          <Card key={a.id}>
            <CardHeader className="pb-3"><CardTitle className="text-base"><AnalysisLink a={a} /></CardTitle></CardHeader>
            <CardContent><RankingTable a={a} /></CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (ns === "risks") {
    const rows = items.flatMap((a) => (a.risks ?? []).map((r) => ({ a, r })));
    if (rows.length === 0) return empty;
    return (
      <Card className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {(["riskDescription", "likelihood", "impact", "level", "mitigation", "analysis"] as const).map((k) => (
                <TableHead key={k} className="text-start">{t(`live.${k}`)}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ a, r }) => (
              <TableRow key={`${a.id}-${r.id}`}>
                <TableCell className="min-w-56" dir="auto">{r.description}</TableCell>
                <TableCell>{t(`live.levels.${r.likelihood}`)}</TableCell>
                <TableCell>{t(`live.levels.${r.impact}`)}</TableCell>
                <TableCell className="font-medium">{t(`live.levels.${r.level}`)}</TableCell>
                <TableCell className="min-w-56 text-muted-foreground" dir="auto">{r.mitigation ?? "—"}</TableCell>
                <TableCell><AnalysisLink a={a} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    );
  }

  const rows = items.flatMap((a) => a.evidence.map((e) => ({ a, e })));
  if (rows.length === 0) return empty;
  return (
    <Card className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            {(["evidenceTitle", "evidenceSource", "verification", "analysis"] as const).map((k) => (
              <TableHead key={k} className="text-start">{t(`live.${k}`)}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ a, e }) => (
            <TableRow key={`${a.id}-${e.id}`}>
              <TableCell className="font-medium" dir="auto">{e.title}</TableCell>
              <TableCell className="text-muted-foreground" dir="auto">{e.source}</TableCell>
              <TableCell>{t(`live.verificationStatuses.${e.verificationStatus}`)}</TableCell>
              <TableCell><AnalysisLink a={a} /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
