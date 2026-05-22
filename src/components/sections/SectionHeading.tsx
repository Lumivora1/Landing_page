import Reveal from "./Reveal";

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Reveal>
        <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
          {eyebrow}
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-5 text-balance bg-gradient-to-b from-white to-white/60 bg-clip-text text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-transparent sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className={`mt-5 text-base text-muted-foreground sm:text-lg ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
