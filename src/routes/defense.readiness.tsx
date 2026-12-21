import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/defense/readiness")({
  beforeLoad: () => { throw redirect({ to: "/assets/availability", statusCode: 301 }); },
});
