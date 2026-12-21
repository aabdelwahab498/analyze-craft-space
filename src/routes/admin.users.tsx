import { createFileRoute } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { PlannedSection } from "@/components/common/PlannedSection";

export const Route = createFileRoute("/admin/users")({
  head: () => ({
    meta: [
      { title: "User and Role Management — Qararak | AI Decision Intelligence Platform" },
      { name: "description", content: "User and Role Management: backend-dependent research workspace with honest empty states." },
      { property: "og:title", content: "User and Role Management — Qararak | AI Decision Intelligence Platform" },
      { property: "og:description", content: "User and Role Management: backend-dependent research workspace with honest empty states." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlannedSection id="adminUsers" icon={Users} />,
});
