import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ClipboardList, FilePlus2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ApiErrorState, EmptyState, LoadingState, PageHeader, StatusBadge } from "@/components/common/ui-states";
import { analysesQueries } from "@/lib/api/analyses";
import { ApiError, isApiConfigured } from "@/lib/api/client";
import { useI18n } from "@/i18n";

export const Route = createFileRoute("/analyses/")({
  head: () => ({
    meta: [
      { title: "My Analyses — AI Decision Intelligence Platform" },
      { name: "description", content: "All decision analyses with status, author, and review state." },
      { property: "og:title", content: "My Analyses — AI Decision Intelligence Platform" },
      { property: "og:description", content: "All decision analyses with status, author, and review state." },
    ],
  }),
  component: MyAnalyses,
});

function MyAnalyses() {
  const { t, formatDate } = useI18n();
  const q = useQuery(analysesQueries.list());
  return (
    <div className="space-y-6">
      <PageHeader
        title={t("analyses.title")}
        description={t("analyses.description")}
        actions={
          <Button asChild>
            <Link to="/analyses/new"><FilePlus2 /> {t("analyses.newBtn")}</Link>
          </Button>
        }
      />
      {!isApiConfigured() || q.isError ? (
        <ApiErrorState error={q.error ?? new ApiError("not_configured", "")} onRetry={() => q.refetch()} />
      ) : q.isPending ? (
        <LoadingState />
      ) : q.data.items.length === 0 ? (
        <EmptyState icon={ClipboardList} title={t("overview.noAnalyses")} description={t("analyses.noAnalysesText")} />
      ) : (
        <Card className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-start">{t("analyses.colTitle")}</TableHead>
                <TableHead className="text-start">{t("analyses.colCategory")}</TableHead>
                <TableHead className="text-start">{t("analyses.colAuthor")}</TableHead>
                <TableHead className="text-start">{t("analyses.colUpdated")}</TableHead>
                <TableHead className="text-start">{t("analyses.colStatus")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {q.data.items.map((a) => (
                <TableRow key={a.id}>
                  <TableCell><Link to="/analyses/$id" params={{ id: a.id }} className="font-medium hover:text-primary" dir="auto">{a.title}</Link></TableCell>
                  <TableCell className="text-muted-foreground">{t(`categories.${a.category}`)}</TableCell>
                  <TableCell className="text-muted-foreground"><bdi>{a.author ?? "—"}</bdi></TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(a.updatedAt)}</TableCell>
                  <TableCell><StatusBadge status={a.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
}
