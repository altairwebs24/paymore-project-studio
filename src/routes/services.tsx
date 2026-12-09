import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/paymore-site";
import { SITE_MEDIA } from "@/lib/site-content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Paymore Projects" },
      {
        name: "description",
        content:
          "Explore Paymore Projects services: composite decking, pergolas, wall cladding, fluted panelling, ceilings, cupboards and laminate flooring.",
      },
      { property: "og:title", content: "Paymore Projects | Home & Outdoor Services" },
      {
        property: "og:description",
        content: "Composite decking, pergolas, cladding, panelling, ceilings, kitchen cupboards and laminate floors.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SITE_MEDIA.projects.modernTerrace },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SITE_MEDIA.projects.modernTerrace },
    ],
  }),
  component: ServicesPage,
});