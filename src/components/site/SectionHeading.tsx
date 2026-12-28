export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="text-2xl leading-[1.875rem] font-bold tracking-tight text-balance md:text-[2rem] md:leading-[2.375rem]">
        {title}
      </h2>
      {subtitle ? <p className="text-sm text-pretty text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}
