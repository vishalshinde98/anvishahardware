import { getRouteApi, Link } from "@tanstack/react-router";
import { MessageCircle, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES, filterProducts, findCategory, PRODUCTS } from "@/data/products";
import { SITE, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

const route = getRouteApi("/");

const chipClass =
  "inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden";

function chipState(active: boolean) {
  return active
    ? "border-secondary bg-secondary text-secondary-foreground"
    : "border-border bg-background text-muted-foreground hover:border-heading hover:text-heading";
}

export function Products() {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const category = findCategory(search.category);
  const urlQuery = search.q ?? "";

  // The box keeps its own text so typing stays instant; the address bar follows it.
  const [text, setText] = useState(urlQuery);
  useEffect(() => {
    setText((current) => (current.trim() === urlQuery ? current : urlQuery));
  }, [urlQuery]);

  const updateQuery = (value: string) => {
    setText(value);
    const q = value.trim();
    void navigate({
      to: ".",
      search: (prev) => ({ ...(prev.category ? { category: prev.category } : {}), ...(q ? { q } : {}) }),
      replace: true,
      resetScroll: false,
    });
  };

  const query = text.trim();
  const results = filterProducts(PRODUCTS, category?.id, query);
  const keepQuery = query ? { q: query } : {};

  const askFor = query || category?.name;
  const askUrl = whatsappUrl(
    askFor
      ? `Hello ${SITE.name}, I am looking for ${askFor}. Please share its price and availability.`
      : `Hello ${SITE.name}, I would like to enquire about your hardware products.`,
  );

  return (
    <section
      id="products"
      className="scroll-mt-16 border-t border-border bg-background py-8 md:py-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title="Popular Products"
            subtitle="Tap WhatsApp Enquiry on any item to ask about price and availability."
          />
          <div className="relative w-full md:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              value={text}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="h-11 rounded-sm bg-background pr-10 pl-9 text-base md:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {text ? (
              <button
                type="button"
                onClick={() => updateQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-heading focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            ) : null}
          </div>
        </div>

        <nav aria-label="Filter products by category" className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
          <ul className="flex gap-2 py-1 md:flex-wrap">
            <li>
              <Link
                to="/"
                search={keepQuery}
                resetScroll={false}
                activeOptions={{ exact: true, includeSearch: true, includeHash: false }}
                className={cn(chipClass, chipState(!category))}
              >
                All
              </Link>
            </li>
            {CATEGORIES.map((item) => (
              <li key={item.id}>
                <Link
                  to="/"
                  search={{ ...keepQuery, category: item.id }}
                  resetScroll={false}
                  activeOptions={{ exact: true, includeSearch: true, includeHash: false }}
                  className={cn(chipClass, chipState(category?.id === item.id))}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="sr-only" role="status">
          {results.length} {results.length === 1 ? "product" : "products"} shown
        </p>

        {results.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-border bg-muted px-6 py-12 text-center">
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-semibold text-heading">
                {query
                  ? `No products match “${query}”${category ? ` in ${category.name}` : ""}`
                  : `${category?.name ?? "These"} products are not listed here yet`}
              </h3>
              <p className="text-sm text-pretty text-muted-foreground">
                Send us a message and we will tell you what we have at the shop.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild className="h-10">
                <a href={askUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" className="h-10">
                <Link to="/" resetScroll={false} onClick={() => setText("")}>
                  Show All Products
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
