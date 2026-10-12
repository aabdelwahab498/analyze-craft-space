import { createFileRoute } from "@tanstack/react-router";
import { BookMarked } from "lucide-react";
import { PlannedSection } from "@/components/common/PlannedSection";

export const Route = createFileRoute("/defense/library")({
  head: () => ({
    meta: [
      { title: "Defense Research Library — AI Decision Intelligence Platform" },
      { name: "description", content: "Defense Research Library: backend-dependent research workspace with honest empty states." },
      { property: "og:title", content: "Defense Research Library — AI Decision Intelligence Platform" },
      { property: "og:description", content: "Defense Research Library: backend-dependent research workspace with honest empty states." },
    ],
  }),
  component: () => <PlannedSection id="defenseLibrary" icon={BookMarked} />,
});
