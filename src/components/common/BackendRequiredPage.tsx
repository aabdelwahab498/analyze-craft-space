import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, PageHeader } from "./ui-states";
import { isApiConfigured } from "@/lib/api/client";

/** Shared scaffold for workspaces whose data comes only from the backend. */
export function BackendRequiredPage({
  title,
  description,
  icon,
  emptyTitle,
  emptyText,
  columns,
  children,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  emptyTitle: string;
  emptyText: string;
  columns: string[];
  children?: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} />
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Planned fields</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {columns.map((c) => (
            <span key={c} className="rounded-md border bg-muted/50 px-2 py-1 text-xs text-muted-foreground">{c}</span>
          ))}
        </CardContent>
      </Card>
      <EmptyState
        icon={icon}
        title={emptyTitle}
        description={`${emptyText} ${isApiConfigured() ? "" : "The analysis service is not connected, so no records exist yet."}`}
        action={
          <Button asChild variant="outline">
            <Link to="/analyses/new">Start an analysis</Link>
          </Button>
        }
      />
      {children}
    </div>
  );
}
