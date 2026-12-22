type SectionHeadingProps = {
  eyebrow: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
      <h2 className="font-mono text-sm font-medium uppercase tracking-[0.45em] text-faint sm:text-base">
        {eyebrow}
      </h2>
      {title && (
        <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl">
          {title}{" "}
          {highlight && (
            <span className="underline decoration-spruce/45 decoration-[3px] underline-offset-4">
              {highlight}
            </span>
          )}
        </p>
      )}
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
