import aboutImage from "@/assets/hand-tools.webp.asset.json";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-border bg-muted py-8 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 md:px-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <img
            src={aboutImage.url}
            alt="Everyday hand tools laid out neatly"
            width={900}
            height={672}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            About Us
          </p>
          <h2 className="text-2xl leading-[1.875rem] font-bold tracking-tight text-balance md:text-[2rem] md:leading-[2.375rem]">
            Welcome to Anvisha Hardware
          </h2>
          <p className="max-w-prose text-base text-pretty text-muted-foreground">
            Anvisha Hardware is your convenient destination for everyday hardware tools, equipment
            and accessories. We aim to make finding the right hardware products simple and
            convenient for every customer.
          </p>
        </div>
      </div>
    </section>
  );
}
