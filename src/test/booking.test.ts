import { describe, expect, it } from "vitest";

import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatSouthAfricanWhatsAppNumber,
  hasSelectedServices,
} from "@/lib/booking";

describe("Paymore Projects quote requests", () => {
  it("requires at least one selected service", () => {
    expect(hasSelectedServices([])).toBe(false);
    expect(hasSelectedServices(["Composite decking"])).toBe(true);
  });

  it("puts the selected services and project details in the WhatsApp draft", () => {
    const message = buildWhatsAppMessage({
      name: "Alex",
      phone: "071 234 5678",
      email: "",
      area: "Johannesburg",
      services: ["Composite decking", "Pergolas"],
      details: "I would like to update the pool deck.",
    });

    expect(message).toContain("Services: Composite decking, Pergolas");
    expect(message).toContain("I would like to update the pool deck.");
  });

  it("opens WhatsApp using the business number provided", () => {
    const number = formatSouthAfricanWhatsAppNumber("0653799372");

    expect(number).toBe("27653799372");
    expect(buildWhatsAppUrl("0653799372", "Hello Paymore Projects")).toBe(
      "https://wa.me/27653799372?text=Hello%20Paymore%20Projects",
    );
  });
});