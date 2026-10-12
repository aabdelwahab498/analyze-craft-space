import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ClipboardList, FilePlus2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ApiErrorState, EmptyState, LoadingState, PageHeader, StatusBadge } from "@/components/common/ui-states";
import { analysesQueries } from "@/lib/api/analyses";
import { ApiError, isApiConfigured } from "@/lib/api/client";
import { CATEGORY_LABELS } from "@/types/domain";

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
  const q = useQuery(analysesQueries.list());
  return (
    <div className="space-y-6">
      <PageHeader
        title="My analyses"
        description="Records loaded from the analysis service."
        actions={
          <Button asChild>
            <Link to="/analyses/new"><FilePlus2 /> New analysis</Link>
          </Button>
        }
      />
      {!isApiConfigured() || q.isError ? (
        <ApiErrorState error={q.error ?? new ApiError("not_configured", "")} onRetry={() => q.refetch()} />
      ) : q.isPending ? (
        <LoadingState />
      ) : q.data.items.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No analyses yet" description="Analyses you create will be listed here." />
      ) : (
        <Card className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {q.data.items.map((a) => (
                <TableRow key={a.id}>
                  <TableCell><Link to="/analyses/$id" params={{ id: a.id }} className="font-medium hover:text-primary">{a.title}</Link></TableCell>
                  <TableCell className="text-muted-foreground">{CATEGORY_LABELS[a.category]}</TableCell>
                  <TableCell className="text-muted-foreground">{a.author ?? "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{new Date(a.updatedAt).toLocaleDateString()}</TableCell>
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
