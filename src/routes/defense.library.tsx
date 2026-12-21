import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/defense/library")({
  beforeLoad: () => { throw redirect({ to: "/assets/library", statusCode: 301 }); },
});
