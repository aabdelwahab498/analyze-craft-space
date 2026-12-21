import { createFileRoute } from "@tanstack/react-router";
import { BookMarked } from "lucide-react";
import { PlannedSection } from "@/components/common/PlannedSection";

export const Route = createFileRoute("/defense/library")({
  head: () => ({
    meta: [
      { title: "Research Library — Qararak | AI Decision Intelligence Platform" },
      { name: "description", content: "Research Library: backend-dependent research workspace with honest empty states." },
      { property: "og:title", content: "Research Library — Qararak | AI Decision Intelligence Platform" },
      { property: "og:description", content: "Research Library: backend-dependent research workspace with honest empty states." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlannedSection id="defenseLibrary" icon={BookMarked} />,
});
