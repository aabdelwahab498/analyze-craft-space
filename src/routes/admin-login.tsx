import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { unlockAdmin } from "@/lib/admin-gate.functions";
import { useI18n } from "@/i18n";
import heroArt from "@/assets/qararak-land.jpg.asset.json";

export const Route = createFileRoute("/admin-login")({
  head: () => ({
    meta: [
      { title: "Admin Access — Qararak | AI Decision Intelligence Platform" },
      { name: "description", content: "Restricted administrator access." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin Access — Qararak | AI Decision Intelligence Platform" },
      { property: "og:description", content: "Restricted administrator access." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const { t } = useI18n();
  const router = useRouter();
  const unlock = useServerFn(unlockAdmin);
  const [error, setError] = useState<"wrong" | "notSet" | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const identifier = String(fd.get("identifier") ?? "");
    const password = String(fd.get("password") ?? "");
    const res = await unlock({ data: { identifier, password } });
    setBusy(false);
    if (res.ok) await router.navigate({ to: "/admin" });
    else setError(res.reason);
  }

  return (
    <div className="mx-auto mt-8 grid max-w-4xl overflow-hidden rounded-lg border md:grid-cols-2">
      <div className="relative hidden min-h-[380px] md:block">
        <img src={heroArt.url} alt="" width={1792} height={1008} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="flag-rule absolute inset-x-0 top-0" aria-hidden />
      </div>
      <Card className="rounded-none border-0">
        <CardHeader className="space-y-2">
          <img
            src="/favicon.svg"
            alt=""
            width={64}
            height={64}
            className="h-14 w-14 object-contain"
          />
          <CardTitle>{t("adminGate.title")}</CardTitle>
          <p className="text-sm text-muted-foreground">{t("adminGate.description")}</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="identifier">{t("adminGate.identifier")}</Label>
              <Input
                id="identifier"
                name="identifier"
                type="text"
                autoCapitalize="none"
                autoComplete="username"
                dir="ltr"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t("adminGate.password")}</Label>
              <Input id="password" name="password" type="password" autoComplete="current-password" required />
            </div>
            {error && <p className="text-sm text-destructive">{t(`adminGate.${error}`)}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{t("adminGate.submit")}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
