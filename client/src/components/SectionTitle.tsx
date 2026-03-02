interface SectionTitleProps {
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionTitle({ title, subtitle, center = true, light = false }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {subtitle && (
        <p className={`text-xs tracking-[0.25em] uppercase mb-3 ${light ? "text-yellow-300/70" : "text-gold"}`}>
          {subtitle}
        </p>
      )}
      <h2 className={`font-serif-display text-3xl md:text-4xl font-light tracking-wide ${light ? "text-white" : "text-foreground"}`}>
        {title}
      </h2>
      <span className={`block w-10 h-0.5 mt-4 ${center ? "mx-auto" : ""}`} style={{ background: "oklch(0.75 0.12 75)" }} />
    </div>
  );
}
