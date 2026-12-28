// Business details for Anvisha Hardware. Edit here and every section updates.
export const SITE = {
  name: "Anvisha Hardware",
  domain: "anvishahardware.com",
  url: "https://anvishahardware.com",
  tagline: "Quality hardware tools and accessories for everyday repair, maintenance and construction.",
  phoneDisplay: "9146423216",
  phoneTel: "+919146423216",
  /** WhatsApp number in international format, digits only. */
  whatsappNumber: "919146423216",
  address: "Sanswadi, Nareshwar Mandir Road, Sanaswadi, Pune-412208, Maharashtra.",
  mapsQuery: "Nareshwar Mandir Road, Sanaswadi, Pune 412208, Maharashtra",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
] as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryMessage(productName: string): string {
  return `Hello ${SITE.name}, I am interested in the ${productName}. Please share its price and availability.`;
}

export function productEnquiryUrl(productName: string): string {
  return whatsappUrl(productEnquiryMessage(productName));
}

export const GENERAL_ENQUIRY_MESSAGE = `Hello ${SITE.name}, I would like to enquire about your hardware products.`;

export const generalEnquiryUrl = whatsappUrl(GENERAL_ENQUIRY_MESSAGE);

export const callUrl = `tel:${SITE.phoneTel}`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`;
