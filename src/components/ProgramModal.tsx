import { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { CoachingProgram, ProgramId } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface ProgramModalProps {
  program: CoachingProgram | null;
  onClose: () => void;
  onBookProgram: (programId: ProgramId) => void;
}

export function ProgramModal({ program, onClose, onBookProgram }: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      className="fixed inset-0 z-50 bg-obsidian/80 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface text-light-on-surface border border-light-outline-variant rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
        <div className="relative aspect-[16/9] w-full bg-obsidian overflow-hidden shrink-0">
          <ResilientImage
            src={program.image}
            alt={program.imageAlt}
            fallbackTitle={program.shortTitle}
            dark
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/25 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            aria-label="Close program details"
            onClick={onClose}
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 bg-obsidian/80 border border-dark-outline-variant text-dark-on-surface rounded-xs transition-colors duration-150 hover:bg-obsidian focus-visible:outline-2 focus-visible:outline-champagne cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex flex-col gap-1">
            <span className="text-xs tracking-[0.12em] uppercase text-champagne-light tabular-nums">
              {program.kicker}
            </span>
            <h3
              id="program-modal-title"
              className="font-headline text-2xl sm:text-3xl font-semibold text-dark-on-surface leading-tight"
            >
              {program.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-5 border-b border-light-outline-variant text-sm text-light-on-surface-variant tabular-nums">
            <span>
              <strong className="font-normal text-light-on-surface">Session:</strong>{' '}
              {program.sessionLength}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-normal text-light-on-surface">Format:</strong> {program.ratio}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-normal text-light-on-surface">Cadence:</strong>{' '}
              {program.cadence}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs tracking-[0.12em] uppercase text-light-secondary">
              Who It Is Built For
            </span>
            <p className="text-[15px] leading-relaxed text-light-on-surface text-pretty">
              {program.idealFor}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs tracking-[0.12em] uppercase text-light-secondary">
              Included In Your Program
            </span>
            <ul className="flex flex-col gap-2.5">
              {program.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-snug text-light-on-surface-variant"
                >
                  <Check
                    className="h-4 w-4 text-light-secondary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
            <span className="text-xs tracking-[0.12em] uppercase text-light-secondary">
              Coaching Progression
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {program.phases.map((step) => (
                <div
                  key={step.phase}
                  className="p-4 bg-light-surface-container-low border border-light-outline-variant rounded-xs flex flex-col gap-1"
                >
                  <span className="font-mono text-xs text-light-secondary tabular-nums">
                    {step.phase}
                  </span>
                  <span className="font-headline text-base font-semibold text-light-on-surface">
                    {step.focus}
                  </span>
                  <p className="text-xs leading-relaxed text-light-on-surface-variant">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-light-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-light-outline-variant text-light-on-surface text-sm tracking-wide rounded-xs transition-colors duration-150 hover:bg-light-surface-container-low cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBookProgram(program.id)}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3 bg-champagne text-on-champagne text-sm tracking-wide rounded-xs transition-colors duration-150 hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne cursor-pointer"
            >
              <span>{program.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
