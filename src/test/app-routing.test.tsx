import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    ["/assets", "/assets/"],
    ["/assets/availability", "/assets/availability"],
    ["/assets/maintenance", "/assets/maintenance"],
    ["/assets/logistics", "/assets/logistics"],
    ["/assets/library", "/assets/library"],
    ["/analyses/context", "/analyses/context/"],
    ...["assessment", "indicators", "findings", "scenarios", "evidence", "comparison", "reports"].map((section) => [
      `/analyses/context/${section}`, `/analyses/context/${section}`,
    ]),
  ])("matches civilian page %s", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });
});
