import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/site";

import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-8">
        <a
          href="#home"
          aria-label="Anvisha Hardware home"
          className="min-w-0 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm text-sm font-semibold text-muted-foreground transition-colors duration-150 hover:text-heading focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <a href="#contact">Contact Us</a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-border bg-background px-6 py-4 md:hidden"
      >
        <div className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-sm py-2.5 text-base font-semibold text-heading"
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="xl" className="mt-2 sm:hidden">
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact Us
            </a>
          </Button>
        </div>
      </nav>
    </header>
  );
}
