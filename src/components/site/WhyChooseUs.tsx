import { BadgeCheck, Headset, MessageCircle, Wrench, type LucideIcon } from "lucide-react";

import { SectionHeading } from "./SectionHeading";

const FEATURES: readonly { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Quality Products",
    description: "Tools and fittings chosen for dependable everyday use.",
    icon: BadgeCheck,
  },
  {
    title: "Everyday Hardware Essentials",
    description: "Hand tools, fasteners, plumbing and electrical supplies in one place.",
    icon: Wrench,
  },
  {
    title: "Helpful Customer Support",
    description: "Straightforward help to match the right tool to your job.",
    icon: Headset,
  },
  {
    title: "Convenient Product Enquiries",
    description: "Ask about any product by phone or WhatsApp before you visit.",
    icon: MessageCircle,
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="scroll-mt-16 border-t border-border bg-background py-8 md:py-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:px-8">
        <SectionHeading
          title="Why Choose Us"
          subtitle="Practical service for local repair and construction needs."
        />
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6 shadow-card"
            >
              <span className="flex size-10 items-center justify-center rounded-sm bg-primary-tint text-primary-hover">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="text-base leading-[1.375rem] font-semibold text-heading">{title}</h3>
              <p className="text-sm text-pretty text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
