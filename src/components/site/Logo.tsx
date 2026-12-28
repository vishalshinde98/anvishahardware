import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary font-display text-lg font-bold text-primary-foreground"
      >
        A
      </span>
      <span
        className={cn(
          "truncate font-display text-lg font-bold tracking-tight",
          onDark ? "text-secondary-foreground" : "text-heading",
        )}
      >
        {SITE.name}
      </span>
    </span>
  );
}
