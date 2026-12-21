import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/analyses/strategic/comparison")({
  beforeLoad: () => { throw redirect({ to: "/analyses/context/comparison", statusCode: 301 }); },
});
