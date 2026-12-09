import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/paymore-site";
import { SITE_MEDIA } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paymore Projects | Decking, Pergolas & Home Finishes" },
      {
        name: "description",
        content:
          "Thoughtful decks, pergolas and finishing touches for Johannesburg homes. Explore Paymore Projects and plan your next space.",
      },
      { property: "og:title", content: "Paymore Projects | Spaces Made for Living" },
      {
        property: "og:description",
        content: "Decking, pergolas and considered finishes for spaces that feel like home.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SITE_MEDIA.heroVideo.poster },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SITE_MEDIA.heroVideo.poster },
    ],
  }),
  component: HomePage,
});
