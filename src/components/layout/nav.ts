import {
  BookOpen,
  ClipboardList,
  FilePlus2,
  FileText,
  GitCompareArrows,
  LayoutDashboard,
  Library,
  Settings,
  ShieldAlert,
} from "lucide-react";
import type { TKey } from "@/i18n/types";

export const NAV_ITEMS = [
  { to: "/", label: "nav.overview", icon: LayoutDashboard },
  { to: "/analyses/new", label: "nav.newAnalysis", icon: FilePlus2 },
  { to: "/analyses", label: "nav.myAnalyses", icon: ClipboardList },
  { to: "/comparison", label: "nav.comparison", icon: GitCompareArrows },
  { to: "/risks", label: "nav.risks", icon: ShieldAlert },
  { to: "/evidence", label: "nav.evidence", icon: Library },
  { to: "/reports", label: "nav.reports", icon: FileText },
  { to: "/methodology", label: "nav.methodology", icon: BookOpen },
  { to: "/settings", label: "nav.settings", icon: Settings },
] as const satisfies readonly { to: string; label: TKey; icon: unknown }[];

export function titleKeyForPath(pathname: string): TKey {
  if (/^\/analyses\/(?!new$)[^/]+$/.test(pathname)) return "nav.analysisDetails";
  return NAV_ITEMS.find((i) => i.to === pathname)?.label ?? "nav.overview";
}
