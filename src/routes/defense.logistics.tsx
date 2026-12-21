import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/defense/logistics")({
  beforeLoad: () => { throw redirect({ to: "/assets/logistics", statusCode: 301 }); },
});
