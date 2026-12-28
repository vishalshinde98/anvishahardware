import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/data/products";
import { productEnquiryUrl } from "@/lib/site";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={720}
          height={538}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-base leading-[1.375rem] font-semibold text-heading">
            {product.name}
          </h3>
          <p className="text-sm text-pretty text-muted-foreground">{product.description}</p>
        </div>
        <Button asChild variant="tint" className="h-10 w-full">
          <a
            href={productEnquiryUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp enquiry about ${product.name}`}
          >
            <MessageCircle aria-hidden="true" />
            WhatsApp Enquiry
          </a>
        </Button>
      </div>
    </article>
  );
}
