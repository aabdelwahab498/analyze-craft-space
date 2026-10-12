import { createFileRoute } from "@tanstack/react-router";
import { Library } from "lucide-react";
import { BackendRequiredPage } from "@/components/common/BackendRequiredPage";

export const Route = createFileRoute("/evidence")({
  head: () => ({
    meta: [
      { title: "Evidence Library — AI Decision Intelligence Platform" },
      { name: "description", content: "Manage supporting evidence with clear provenance and verification status." },
      { property: "og:title", content: "Evidence Library — AI Decision Intelligence Platform" },
      { property: "og:description", content: "Manage supporting evidence with clear provenance and verification status." },
    ],
  }),
  component: () => (
    <BackendRequiredPage
      title="Evidence library"
      description="Sources supporting your analyses, with provenance and verification status. Automated retrieval and document processing are not available yet."
      icon={Library}
      emptyTitle="No evidence stored"
      emptyText="Evidence added in an analysis will be stored here once the backend is connected."
      columns={["Title", "Source / publisher", "Publication date", "Source type", "URL", "Summary / notes", "Verification status", "Linked analysis"]}
    />
  ),
});
