import { createFileRoute } from "@tanstack/react-router";

import { ProjectsPage } from "@/components/paymore-site";
import { SITE_MEDIA } from "@/lib/site-content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | Paymore Projects Johannesburg" },
      {
        name: "description",
        content: "Browse Paymore Projects work in decking, pergolas, outdoor living and home finishes.",
      },
      { property: "og:title", content: "Paymore Projects | Project Gallery" },
      {
        property: "og:description",
        content: "Explore completed and in-progress decking, pergola and outdoor-living projects.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SITE_MEDIA.projects.poolsideDeck },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SITE_MEDIA.projects.poolsideDeck },
    ],
  }),
  component: ProjectsPage,
});