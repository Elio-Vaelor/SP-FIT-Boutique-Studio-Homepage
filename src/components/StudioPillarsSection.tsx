import { STUDIO_PILLARS } from '../data/studioData';

export function StudioPillarsSection() {
  return (
    <section
      id="studio"
      className="bg-light-surface-container-low text-light-on-surface py-12 md:py-14 border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {STUDIO_PILLARS.map((pillar) => (
          <div key={pillar.title} className="flex flex-col gap-1.5">
            <span className="text-xs tracking-[0.12em] uppercase text-light-secondary tabular-nums">
              {pillar.kicker}
            </span>
            <h3 className="font-headline text-[22px] leading-7 font-semibold text-light-on-surface">
              {pillar.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
