import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/defense/maintenance")({
  beforeLoad: () => { throw redirect({ to: "/assets/maintenance", statusCode: 301 }); },
});
