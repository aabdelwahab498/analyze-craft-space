import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/analyses/strategic/scenarios")({
  beforeLoad: () => { throw redirect({ to: "/analyses/context/scenarios", statusCode: 301 }); },
});
