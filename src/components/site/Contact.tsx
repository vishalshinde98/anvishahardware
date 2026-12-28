import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { callUrl, directionsUrl, generalEnquiryUrl, SITE } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border bg-muted py-8 md:py-16">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-border bg-card p-6 shadow-card md:p-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <h2 className="text-2xl leading-[1.875rem] font-bold tracking-tight text-balance md:text-[2rem] md:leading-[2.375rem]">
              Visit Anvisha Hardware
            </h2>
            <dl className="flex flex-col gap-4">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                <Phone aria-hidden="true" className="mt-0.5 size-5 text-primary" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Phone</dt>
                  <dd>
                    <a
                      href={callUrl}
                      className="text-base font-semibold text-heading tabular-nums hover:text-primary-hover"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                <MessageCircle aria-hidden="true" className="mt-0.5 size-5 text-primary" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">WhatsApp</dt>
                  <dd>
                    <a
                      href={generalEnquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-heading tabular-nums hover:text-primary-hover"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 text-primary" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Address</dt>
                  <dd>
                    <address className="text-sm text-pretty text-foreground not-italic">
                      {SITE.address}
                    </address>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <Button asChild size="xl" className="w-full">
              <a href={callUrl}>
                <Phone aria-hidden="true" />
                Call Now
              </a>
            </Button>
            <Button asChild size="xl" variant="secondary" className="w-full">
              <a href={generalEnquiryUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </Button>
            <Button asChild size="xl" variant="outline" className="w-full">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden="true" className="text-primary" />
                Get Directions
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
