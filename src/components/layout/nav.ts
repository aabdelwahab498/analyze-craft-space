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

export const NAV_ITEMS = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/analyses/new", label: "New Analysis", icon: FilePlus2 },
  { to: "/analyses", label: "My Analyses", icon: ClipboardList },
  { to: "/comparison", label: "Alternatives Comparison", icon: GitCompareArrows },
  { to: "/risks", label: "Risk Assessment", icon: ShieldAlert },
  { to: "/evidence", label: "Evidence Library", icon: Library },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/methodology", label: "Research Methodology", icon: BookOpen },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function titleForPath(pathname: string): string {
  if (/^\/analyses\/(?!new$)[^/]+$/.test(pathname)) return "Analysis Details";
  const exact = NAV_ITEMS.find((i) => i.to === pathname);
  return exact?.label ?? "AI Decision Intelligence";
}
