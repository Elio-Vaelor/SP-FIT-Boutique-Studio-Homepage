import { ArrowRight } from 'lucide-react';
import { COACHING_PROGRAMS, CoachingProgram, ProgramId } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface ProgramsSectionProps {
  onSelectBooking: (programId: ProgramId) => void;
  onInspectProgram: (program: CoachingProgram) => void;
}

export function ProgramsSection({ onSelectBooking, onInspectProgram }: ProgramsSectionProps) {
  return (
    <section
      id="programs"
      className="bg-light-surface text-light-on-surface py-16 md:py-20 border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs tracking-[0.12em] uppercase text-light-secondary">
              Core Offerings
            </span>
            <h2 className="font-headline text-3xl md:text-[40px] leading-[1.15] tracking-[-0.015em] font-semibold text-light-on-surface text-balance">
              Tailored Coaching Architecture
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-light-on-surface-variant max-w-md text-pretty">
            Every program begins with a movement diagnostic and body composition baseline to
            calibrate training volume, recovery, and nutrition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {COACHING_PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-150 hover:border-champagne"
            >
              <button
                type="button"
                onClick={() => onInspectProgram(program)}
                className="aspect-[4/3] w-full bg-light-surface-container-low overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-champagne"
                aria-label={`View program breakdown for ${program.title}`}
              >
                <ResilientImage
                  src={program.image}
                  alt={program.imageAlt}
                  fallbackTitle={program.shortTitle}
                  className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.02]"
                />
              </button>

              <div className="p-6 flex flex-col justify-between gap-5 flex-1">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs tracking-[0.12em] uppercase text-light-secondary tabular-nums">
                      {program.kicker}
                    </span>
                    <h3 className="font-headline text-[22px] leading-7 font-semibold text-light-on-surface">
                      {program.title}
                    </h3>
                  </div>

                  <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                    {program.description}
                  </p>

                  <div className="pt-1 flex items-center gap-2 text-xs text-light-on-surface-variant tabular-nums">
                    <span>{program.sessionLength}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.ratio}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.cadence}</span>
                  </div>
                </div>

                <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectBooking(program.id)}
                    className="inline-flex items-center gap-2 text-sm tracking-wide text-light-primary hover:text-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne cursor-pointer"
                  >
                    <span>{program.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onInspectProgram(program)}
                    className="text-xs tracking-wide text-light-on-surface-variant underline underline-offset-4 decoration-light-outline-variant hover:text-light-primary hover:decoration-champagne transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne cursor-pointer"
                  >
                    Details
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
