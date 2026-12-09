export type QuoteRequest = {
  name: string;
  phone: string;
  email: string;
  area: string;
  services: string[];
  details: string;
};

export function hasSelectedServices(services: string[]): boolean {
  return services.length > 0;
}

export function formatSouthAfricanWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `27${digits.slice(1)}`;
  if (digits.startsWith("27")) return digits;
  return `27${digits}`;
}

export function buildWhatsAppMessage(request: QuoteRequest): string {
  const contactLines = [
    `Name: ${request.name}`,
    `Phone: ${request.phone}`,
    ...(request.email ? [`Email: ${request.email}`] : []),
    `Area: ${request.area}`,
    `Services: ${request.services.join(", ")}`,
    "Project details:",
    request.details,
  ];

  return ["Hello Paymore Projects, I'd like to request a quote.", "", ...contactLines].join("\n");
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const internationalNumber = formatSouthAfricanWhatsAppNumber(phone);
  return `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`;
}