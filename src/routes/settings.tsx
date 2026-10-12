import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/ui-states";
import { useTheme } from "@/hooks/use-theme";
import { getApiBaseUrl } from "@/lib/api/client";
import { useBackendState } from "@/components/layout/BackendStatus";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — AI Decision Intelligence Platform" },
      { name: "description", content: "Profile, appearance, language, and backend connection settings." },
      { property: "og:title", content: "Settings — AI Decision Intelligence Platform" },
      { property: "og:description", content: "Profile, appearance, language, and backend connection settings." },
    ],
  }),
  component: Settings,
});

function Settings() {
  const { theme, setTheme } = useTheme();
  const base = getApiBaseUrl();
  const backend = useBackendState();
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Profile</CardTitle><CardDescription>Provided by the backend once sign-in is implemented.</CardDescription></CardHeader>
          <CardContent className="text-sm text-muted-foreground">Not signed in. Roles (Administrator, Analyst, Reviewer) will be enforced by the backend.</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Appearance</CardTitle></CardHeader>
          <CardContent className="flex gap-2">
            {(["light", "dark"] as const).map((t) => (
              <Button key={t} variant={theme === t ? "default" : "outline"} onClick={() => setTheme(t)} aria-pressed={theme === t}>
                {t === "light" ? "Light" : "Dark"}
              </Button>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Language</CardTitle><CardDescription>Additional languages are planned.</CardDescription></CardHeader>
          <CardContent className="text-sm">English</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">API connection</CardTitle><CardDescription>Set via the VITE_API_BASE_URL environment variable. No secrets are stored in the browser.</CardDescription></CardHeader>
          <CardContent className="space-y-1 text-sm">
            <p>Base URL: <span className="font-mono text-xs">{base ?? "not configured"}</span></p>
            <p>Status: {backend.label}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
