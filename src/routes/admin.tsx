import { createFileRoute, Outlet, redirect, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAdminStatus, lockAdmin } from "@/lib/admin-gate.functions";
import { useI18n } from "@/i18n";

export const Route = createFileRoute("/admin")({
  beforeLoad: async () => {
    const { unlocked } = await getAdminStatus();
    if (!unlocked) throw redirect({ to: "/admin-login" });
  },
  component: AdminLayout,
});

function AdminLayout() {
  const { t } = useI18n();
  const router = useRouter();
  const lock = useServerFn(lockAdmin);
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={async () => {
            await lock();
            await router.navigate({ to: "/admin-login" });
          }}
        >
          <Lock className="h-4 w-4" /> {t("adminGate.lock")}
        </Button>
      </div>
      <Outlet />
    </div>
  );
}
