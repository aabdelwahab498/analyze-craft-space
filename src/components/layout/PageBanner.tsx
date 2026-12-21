import { useRouterState } from "@tanstack/react-router";
import mainAsset from "@/assets/land-planners.jpg.asset.json";
import assetYard from "@/assets/asset-yard.jpg.asset.json";
import assetMonitoring from "@/assets/asset-monitoring.jpg.asset.json";
import fleetWorkshop from "@/assets/fleet-workshop.jpg.asset.json";
import commercialLogistics from "@/assets/commercial-logistics.jpg.asset.json";
import researchAsset from "@/assets/planning-research.jpg.asset.json";
import technologyAsset from "@/assets/planning-technology.jpg.asset.json";

const main = mainAsset.url;
const analysesNew = researchAsset.url;
const methodology = researchAsset.url;
const comparison = researchAsset.url;
const evidence = researchAsset.url;
const reports = researchAsset.url;
const risks = technologyAsset.url;
const defense = assetYard.url;
const readiness = assetMonitoring.url;
const maintenance = fleetWorkshop.url;
const logistics = commercialLogistics.url;
const library = researchAsset.url;
const ai = technologyAsset.url;
const agentsActivity = technologyAsset.url;
const agentsEvaluation = technologyAsset.url;
const workflows = technologyAsset.url;
const dev = technologyAsset.url;
const devApi = technologyAsset.url;
const devData = technologyAsset.url;
const devArchitecture = technologyAsset.url;
const devIntegrations = technologyAsset.url;
const devReleases = researchAsset.url;
const devTests = technologyAsset.url;
const settings = technologyAsset.url;
const admin = technologyAsset.url;
const adminAudit = researchAsset.url;
const adminUsers = technologyAsset.url;
const strategic = mainAsset.url;

/** Civilian banner per page; falls back to the section banner for unknown sub-routes. */
const PAGE_BANNERS: Record<string, string> = {
  "/analyses": main,
  "/analyses/new": analysesNew,
  "/methodology": methodology,
  "/comparison": comparison,
  "/evidence": evidence,
  "/reports": reports,
  "/risks": risks,
  "/defense": defense,
  "/defense/readiness": readiness,
  "/defense/maintenance": maintenance,
  "/defense/logistics": logistics,
  "/defense/library": library,
  "/agents": ai,
  "/agents/activity": agentsActivity,
  "/agents/evaluation": agentsEvaluation,
  "/agents/workflows": workflows,
  "/dev": dev,
  "/dev/api": devApi,
  "/dev/data": devData,
  "/dev/architecture": devArchitecture,
  "/dev/integrations": devIntegrations,
  "/dev/releases": devReleases,
  "/dev/tests": devTests,
  "/settings": settings,
  "/admin": admin,
  "/admin/audit": adminAudit,
  "/admin/users": adminUsers,
};

function pick(path: string): string | null {
  if (path.startsWith("/analyses/strategic")) return strategic;
  if (path === "/" || path === "/admin-login") return null;
  if (PAGE_BANNERS[path]) return PAGE_BANNERS[path];
  if (path.startsWith("/defense")) return defense;
  if (path.startsWith("/agents")) return ai;
  if (path.startsWith("/dev")) return dev;
  if (path.startsWith("/admin")) return admin;
  return main;
}

/** Decorative per-page banner shown at the top of every page except the home page. */
export function PageBanner() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const src = pick(path);
  if (!src) return null;
  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-primary/30 shadow-lg">
      <img src={src} alt="" aria-hidden width={2160} height={720} fetchPriority="high" className="h-32 w-full object-cover sm:h-44 lg:h-56" />
    </div>
  );
}
