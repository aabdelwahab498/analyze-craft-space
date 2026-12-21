import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/analyses/strategic/indicators")({
  beforeLoad: () => { throw redirect({ to: "/analyses/context/indicators", statusCode: 301 }); },
});
