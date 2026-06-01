export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#1f5d96]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-[#10213a] md:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-8 text-[#5b6b84] md:text-lg">
        {description}
      </p>
    </div>
  );
}
