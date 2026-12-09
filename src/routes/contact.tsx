import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/paymore-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Request a Quote | Paymore Projects" },
      {
        name: "description",
        content:
          "Request a Paymore Projects quote in Johannesburg. Choose services, share your project details and continue with WhatsApp.",
      },
      { property: "og:title", content: "Request a Paymore Projects Quote" },
      {
        property: "og:description",
        content: "Choose your services and tell Paymore Projects what you have in mind.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});