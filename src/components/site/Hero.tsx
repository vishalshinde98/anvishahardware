import heroImage from "@/assets/hero.webp.asset.json";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="scroll-mt-16 border-b border-border bg-background py-8 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 md:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-[2rem] leading-[2.375rem] font-bold tracking-tight text-balance md:text-[2.75rem] md:leading-[3.125rem]">
              Everything You Need for Your Hardware Projects.
            </h1>
            <p className="max-w-prose text-base text-pretty text-muted-foreground">
              Discover quality hardware tools and accessories for your everyday repair, maintenance
              and construction needs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="xl">
              <a href="#products">Explore Products</a>
            </Button>
            <Button asChild size="xl" variant="secondary">
              <a href="#contact">Contact Us</a>
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-muted shadow-card">
          <img
            src={heroImage.url}
            alt="Hammer, screwdrivers, spanners, pliers and an electric drill laid out on a workbench"
            width={1200}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
