type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-signal/80">
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-5 text-pretty text-base leading-8 text-white/68 sm:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
