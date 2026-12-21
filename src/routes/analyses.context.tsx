import { createFileRoute, Outlet } from "@tanstack/react-router";
import { StrategicProvider } from "@/features/strategic/context";
export const Route = createFileRoute("/analyses/context")({ component: StrategicLayout });
function StrategicLayout() { return <StrategicProvider><Outlet /></StrategicProvider>; }