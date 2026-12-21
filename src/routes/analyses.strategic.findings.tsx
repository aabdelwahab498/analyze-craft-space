import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/analyses/strategic/findings")({
  beforeLoad: () => { throw redirect({ to: "/analyses/context/findings", statusCode: 301 }); },
});
