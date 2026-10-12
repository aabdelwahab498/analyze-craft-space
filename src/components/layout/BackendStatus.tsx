import { useQuery } from "@tanstack/react-query";
import { analysesQueries } from "@/lib/api/analyses";
import { ApiError, isApiConfigured } from "@/lib/api/client";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export function useBackendState() {
  const configured = isApiConfigured();
  const q = useQuery(analysesQueries.list());
  if (!configured) return { state: "not_configured" as const, label: "Backend not configured" };
  if (q.isPending) return { state: "checking" as const, label: "Checking backend…" };
  if (q.isError) {
    const kind = q.error instanceof ApiError ? q.error.kind : "unknown";
    if (kind === "unauthorized" || kind === "forbidden") return { state: "auth" as const, label: "Backend reachable — sign-in required" };
    return { state: "unavailable" as const, label: "Backend unavailable" };
  }
  return { state: "connected" as const, label: "Backend connected" };
}

export function BackendStatus() {
  const { state, label } = useBackendState();
  const dot = {
    not_configured: "bg-muted-foreground",
    checking: "bg-warning animate-pulse",
    auth: "bg-warning",
    unavailable: "bg-destructive",
    connected: "bg-success",
  }[state];
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="hidden items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground sm:inline-flex" role="status">
          <span className={cn("h-2 w-2 rounded-full", dot)} aria-hidden />
          {label}
        </span>
      </TooltipTrigger>
      <TooltipContent>Connection to the FastAPI analysis service (VITE_API_BASE_URL).</TooltipContent>
    </Tooltip>
  );
}
