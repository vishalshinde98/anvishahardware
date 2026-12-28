import { callUrl, generalEnquiryUrl, NAV_LINKS, SITE } from "@/lib/site";

import { Logo } from "./Logo";

const linkClass =
  "rounded-sm text-sm text-secondary-foreground/75 transition-colors duration-150 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <Logo onDark />
            <p className="max-w-xs text-sm text-pretty text-secondary-foreground/75">
              Your local shop for everyday hardware tools and accessories in Sanaswadi, Pune.
            </p>
            <a href={SITE.url} className="w-fit rounded-sm text-sm font-semibold text-primary hover:underline">
              {SITE.domain}
            </a>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            <h2 className="font-sans text-sm font-semibold text-secondary-foreground">
              Quick Navigation
            </h2>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <h2 className="font-sans text-sm font-semibold text-secondary-foreground">
              Contact Information
            </h2>
            <ul className="flex flex-col gap-2">
              <li>
                <a href={callUrl} className={linkClass}>
                  Phone: <span className="tabular-nums">{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={generalEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp: <span className="tabular-nums">{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <address className="text-sm text-pretty text-secondary-foreground/75 not-italic">
                  {SITE.address}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-secondary-foreground/15 pt-6">
          <p className="text-xs text-secondary-foreground/75">
            © 2026 Anvisha Hardware. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
