import { createFileRoute } from "@tanstack/react-router";
import { StrategicWorkspace } from "@/features/strategic/StrategicWorkspace";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/analyses/strategic/indicators")({ head: () => pageHead("Regional Indicators", "Source-linked regional indicator definitions, units, reporting periods and limitations."), component: Page });
function Page() { return <StrategicWorkspace section="indicators" />; }