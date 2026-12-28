import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CATEGORIES } from "@/data/products";

import { SectionHeading } from "./SectionHeading";

export function Categories() {
  return (
    <section id="categories" className="scroll-mt-16 bg-muted py-8 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:px-8">
        <SectionHeading
          title="Product Categories"
          subtitle="Pick a category to see matching products."
        />

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <li key={category.id}>
              <Link
                to="/"
                search={{ category: category.id }}
                hash="products"
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    width={720}
                    height={538}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <h3 className="text-base leading-[1.375rem] font-semibold text-heading">
                    {category.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-heading">
                    Explore
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
