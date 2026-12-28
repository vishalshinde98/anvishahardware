// Local catalogue for the website. To add or change a category or product, edit the
// lists below. Do not add prices, ratings, discounts or stock: customers ask on WhatsApp.
import allenKeys from "@/assets/allen-keys.webp.asset.json";
import electricDrill from "@/assets/electric-drill.webp.asset.json";
import electrical from "@/assets/electrical.webp.asset.json";
import hammer from "@/assets/hammer.webp.asset.json";
import handTools from "@/assets/hand-tools.webp.asset.json";
import measuringTape from "@/assets/measuring-tape.webp.asset.json";
import nutsBolts from "@/assets/nuts-bolts.webp.asset.json";
import pliers from "@/assets/pliers.webp.asset.json";
import plumbing from "@/assets/plumbing.webp.asset.json";
import screwdriverSet from "@/assets/screwdriver-set.webp.asset.json";
import spanner from "@/assets/spanner.webp.asset.json";

export interface Category {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  image: string;
  imageAlt: string;
}

export const CATEGORIES: readonly Category[] = [
  {
    id: "hand-tools",
    name: "Hand Tools",
    image: handTools.url,
    imageAlt: "Hammer, screwdrivers, spanners and pliers laid out on a workbench",
  },
  {
    id: "power-tools",
    name: "Power Tools",
    image: electricDrill.url,
    imageAlt: "Cordless electric drill",
  },
  {
    id: "screws-fasteners",
    name: "Screws & Fasteners",
    image: nutsBolts.url,
    imageAlt: "Bolts, nuts and washers arranged in rows",
  },
  {
    id: "measuring-tools",
    name: "Measuring Tools",
    image: measuringTape.url,
    imageAlt: "Retractable measuring tape",
  },
  {
    id: "plumbing-accessories",
    name: "Plumbing Accessories",
    image: plumbing.url,
    imageAlt: "Brass and PVC pipe fittings with thread seal tape",
  },
  {
    id: "electrical-accessories",
    name: "Electrical Accessories",
    image: electrical.url,
    imageAlt: "Wall switch, coil of wire, circuit breaker and insulation tape",
  },
];

export const PRODUCTS: readonly Product[] = [
  {
    id: "hammer",
    name: "Hammer",
    description: "Claw hammer for driving and pulling nails in everyday repair work.",
    categoryId: "hand-tools",
    image: hammer.url,
    imageAlt: "Claw hammer with a rubber grip handle",
  },
  {
    id: "screwdriver-set",
    name: "Screwdriver Set",
    description: "Driver with assorted bits for common screw types around the home.",
    categoryId: "hand-tools",
    image: screwdriverSet.url,
    imageAlt: "Screwdriver set with assorted bits in a case",
  },
  {
    id: "combination-pliers",
    name: "Combination Pliers",
    description: "Grip, bend and cut wire with one handy tool.",
    categoryId: "hand-tools",
    image: pliers.url,
    imageAlt: "Combination pliers with insulated handles",
  },
  {
    id: "adjustable-spanner",
    name: "Adjustable Spanner",
    description: "One spanner that adjusts to fit nuts and bolts of different sizes.",
    categoryId: "hand-tools",
    image: spanner.url,
    imageAlt: "Steel adjustable spanner",
  },
  {
    id: "measuring-tape",
    name: "Measuring Tape",
    description: "Retractable tape for quick, accurate measurements on any job.",
    categoryId: "measuring-tools",
    image: measuringTape.url,
    imageAlt: "Retractable measuring tape",
  },
  {
    id: "electric-drill",
    name: "Electric Drill",
    description: "Drill for making holes and driving screws in wood, metal and walls.",
    categoryId: "power-tools",
    image: electricDrill.url,
    imageAlt: "Cordless electric drill",
  },
  {
    id: "allen-key-set",
    name: "Allen Key Set",
    description: "Hex keys in assorted sizes for furniture, cycles and machinery.",
    categoryId: "hand-tools",
    image: allenKeys.url,
    imageAlt: "Folding Allen key set in assorted sizes",
  },
  {
    id: "nuts-bolts",
    name: "Nuts & Bolts",
    description: "Nuts, bolts and washers for fixing and fastening work.",
    categoryId: "screws-fasteners",
    image: nutsBolts.url,
    imageAlt: "Bolts, nuts and washers arranged in rows",
  },
];

export function findCategory(id: string | undefined): Category | undefined {
  return CATEGORIES.find((category) => category.id === id);
}

/** Products in a category (all when none is given) whose name or description matches the search text. */
export function filterProducts(
  products: readonly Product[],
  categoryId: string | undefined,
  query: string,
): Product[] {
  const needle = query.trim().toLowerCase();
  return products.filter((product) => {
    if (categoryId && product.categoryId !== categoryId) return false;
    if (!needle) return true;
    const categoryName = findCategory(product.categoryId)?.name ?? "";
    return `${product.name} ${product.description} ${categoryName}`.toLowerCase().includes(needle);
  });
}
