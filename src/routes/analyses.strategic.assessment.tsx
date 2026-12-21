import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/analyses/strategic/assessment")({
  beforeLoad: () => { throw redirect({ to: "/analyses/context/assessment", statusCode: 301 }); },
});
