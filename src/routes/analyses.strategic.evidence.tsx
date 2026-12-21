import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/analyses/strategic/evidence")({
  beforeLoad: () => { throw redirect({ to: "/analyses/context/evidence", statusCode: 301 }); },
});
