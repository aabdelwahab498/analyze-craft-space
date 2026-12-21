import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/analyses/strategic/")({
  beforeLoad: () => { throw redirect({ to: "/analyses/context", statusCode: 301 }); },
});
