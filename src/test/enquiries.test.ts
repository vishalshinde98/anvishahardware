import { describe, expect, it } from "vitest";

import { filterProducts, PRODUCTS } from "@/data/products";
import { generalEnquiryUrl, productEnquiryUrl } from "@/lib/site";

describe("WhatsApp enquiries", () => {
  it("opens the shop's WhatsApp with the prefilled product message", () => {
    const url = new URL(productEnquiryUrl("Hammer"));

    expect(`${url.origin}${url.pathname}`).toBe("https://wa.me/919146423216");
    expect(url.searchParams.get("text")).toBe(
      "Hello Anvisha Hardware, I am interested in the Hammer. Please share its price and availability.",
    );
  });

  it("keeps names with special characters intact", () => {
    const url = new URL(productEnquiryUrl("Nuts & Bolts"));

    expect(url.searchParams.get("text")).toContain("interested in the Nuts & Bolts.");
  });

  it("sends general enquiries to the same WhatsApp number", () => {
    expect(generalEnquiryUrl.startsWith("https://wa.me/919146423216?text=")).toBe(true);
  });
});

describe("Product filters", () => {
  it("lists the eight sample products when nothing is filtered", () => {
    expect(filterProducts(PRODUCTS, undefined, "").map((p) => p.name)).toEqual([
      "Hammer",
      "Screwdriver Set",
      "Combination Pliers",
      "Adjustable Spanner",
      "Measuring Tape",
      "Electric Drill",
      "Allen Key Set",
      "Nuts & Bolts",
    ]);
  });

  it("filters by category", () => {
    expect(filterProducts(PRODUCTS, "power-tools", "").map((p) => p.name)).toEqual([
      "Electric Drill",
    ]);
  });

  it("searches by name without caring about case", () => {
    expect(filterProducts(PRODUCTS, undefined, "  SPANNER ").map((p) => p.name)).toEqual([
      "Adjustable Spanner",
    ]);
  });

  it("combines category and search", () => {
    expect(filterProducts(PRODUCTS, "measuring-tools", "hammer")).toEqual([]);
  });
});
