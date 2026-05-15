export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-bold tracking-normal md:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-muted-foreground md:text-lg">{description}</p>
    </div>
  );
}
