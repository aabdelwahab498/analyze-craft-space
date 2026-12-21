import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/analyses/strategic/reports")({
  beforeLoad: () => { throw redirect({ to: "/analyses/context/reports", statusCode: 301 }); },
});
