import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/paymore-site";
import { SITE_MEDIA } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Paymore Projects Johannesburg" },
      {
        name: "description",
        content:
          "Meet Paymore Projects, a Johannesburg team focused on outdoor living, decking, pergolas and considered home finishes.",
      },
      { property: "og:title", content: "About Paymore Projects" },
      {
        property: "og:description",
        content: "Learn about Paymore Projects and the spaces we help shape across Johannesburg.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SITE_MEDIA.projects.gardenLounge },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SITE_MEDIA.projects.gardenLounge },
    ],
  }),
  component: AboutPage,
});