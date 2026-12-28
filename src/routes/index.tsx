import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Categories } from "@/components/site/Categories";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Products } from "@/components/site/Products";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { SITE } from "@/lib/site";

const TITLE = "Anvisha Hardware | Quality Hardware Tools";
const DESCRIPTION =
  "Anvisha Hardware in Sanaswadi, Pune: hand tools, power tools, fasteners, measuring tools, plumbing and electrical accessories. Enquire on WhatsApp or call 9146423216.";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nareshwar Mandir Road, Sanaswadi",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "412208",
    addressCountry: "IN",
  },
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { category?: string; q?: string } => {
    const category = search["category"];
    const q = search["q"];
    return {
      ...(typeof category === "string" && category ? { category } : {}),
      ...(typeof q === "string" && q ? { q } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(STRUCTURED_DATA) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
        <Products />
        <About />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
