interface PageHeroProps {
  title: string;
  subtitle?: string;
  bgColor?: string;
}

export default function PageHero({ title, subtitle, bgColor = "bg-navy" }: PageHeroProps) {
  return (
    <section className={`${bgColor} pt-28 pb-16 md:pt-36 md:pb-20`}>
      <div className="container text-center">
        <h1 className="font-serif-display text-4xl md:text-5xl font-light text-white tracking-wider mb-3">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm tracking-[0.2em] uppercase text-yellow-300/80">{subtitle}</p>
        )}
        <span className="gold-line" />
      </div>
    </section>
  );
}
