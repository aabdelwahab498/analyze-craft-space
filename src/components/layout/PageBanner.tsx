import { useRouterState } from "@tanstack/react-router";
import main from "@/assets/banner-main.jpg";
import defense from "@/assets/banner-defense.jpg";
import ai from "@/assets/banner-ai.jpg";
import dev from "@/assets/banner-dev.jpg";
import admin from "@/assets/banner-admin.jpg";

function pick(path: string): string | null {
  if (path === "/" || path === "/admin-login") return null;
  if (path.startsWith("/defense")) return defense;
  if (path.startsWith("/agents")) return ai;
  if (path.startsWith("/dev")) return dev;
  if (path.startsWith("/admin")) return admin;
  return main;
}

/** Decorative section banner shown at the top of every page except the home page. */
export function PageBanner() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const src = pick(path);
  if (!src) return null;
  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-primary/30 shadow-lg">
      <img src={src} alt="" aria-hidden width={1920} height={640} className="h-32 w-full object-cover sm:h-44 lg:h-56" />
    </div>
  );
}
