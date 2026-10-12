import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { AlertTriangle, CloudOff, FlaskConical, Loader2, PlugZap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import type { AnalysisStatus, SectionStatus } from "@/types/domain";

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 text-sm text-muted-foreground sm:text-base">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-lg border border-dashed bg-card/50 px-6 py-12 text-center", className)}>
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-muted text-muted-foreground">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function LoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {label}
    </div>
  );
}

/** Renders the right message for any API failure, including "no backend configured". */
export function ApiErrorState({ error, onRetry, className }: { error: unknown; onRetry?: () => void; className?: string }) {
  const apiErr = error instanceof ApiError ? error : null;
  if (apiErr?.kind === "not_configured") {
    return (
      <EmptyState
        className={className}
        icon={PlugZap}
        title="Backend not connected"
        description="This data comes from the analysis service, which is not connected yet. No records are shown and no results are simulated."
      />
    );
  }
  return (
    <div role="alert" className={cn("flex flex-col items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-6 py-10 text-center", className)}>
      {apiErr?.kind === "network" ? <CloudOff className="h-5 w-5 text-destructive" /> : <AlertTriangle className="h-5 w-5 text-destructive" />}
      <p className="text-sm font-medium">{apiErr?.message ?? "Something went wrong while loading data."}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}

export function IllustrativeBadge({ label = "Illustrative example — not a real result" }: { label?: string }) {
  return (
    <Badge variant="outline" className="gap-1 border-warning/50 bg-warning/10 text-warning-foreground dark:text-warning">
      <FlaskConical className="h-3 w-3" /> {label}
    </Badge>
  );
}

const STATUS_STYLE: Record<AnalysisStatus | SectionStatus, { label: string; cls: string }> = {
  not_started: { label: "Not started", cls: "bg-muted text-muted-foreground" },
  draft: { label: "Draft", cls: "bg-secondary text-secondary-foreground" },
  submitted: { label: "Submitted", cls: "bg-primary/10 text-primary" },
  processing: { label: "Processing", cls: "bg-primary/10 text-primary" },
  completed: { label: "Completed", cls: "bg-success/15 text-success" },
  failed: { label: "Failed", cls: "bg-destructive/10 text-destructive" },
  awaiting_review: { label: "Awaiting review", cls: "bg-insight/15 text-insight" },
  reviewed: { label: "Reviewed", cls: "bg-success/15 text-success" },
};

export function StatusBadge({ status }: { status: AnalysisStatus | SectionStatus }) {
  const s = STATUS_STYLE[status];
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", s.cls)}>{s.label}</span>;
}
