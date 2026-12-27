import { ArrowRight, CalendarCheck } from 'lucide-react';
import { BookingRecord } from '../data/studioData';

interface BookingBannerProps {
  onOpenBooking: () => void;
  savedBooking: BookingRecord | null;
}

export function BookingBanner({ onOpenBooking, savedBooking }: BookingBannerProps) {
  return (
    <section
      id="book"
      className="bg-obsidian text-dark-on-surface py-16 md:py-20 border-t border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-xs tracking-[0.12em] uppercase text-champagne-light">
              Complimentary Strategy Session
            </span>
            <h2 className="font-headline text-3xl md:text-[40px] leading-[1.15] tracking-[-0.015em] font-semibold text-dark-on-surface text-balance">
              Ready to Sculpt Your Strongest Physique?
            </h2>
            <p className="text-[15px] leading-relaxed text-dark-on-surface-variant text-pretty">
              Meet with a senior coach at our West 5th Street studio for a private tour, body
              composition baseline, and custom 90-day training roadmap.
            </p>

            {savedBooking && (
              <div className="pt-2 flex items-center gap-2 text-xs text-champagne-light">
                <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Request on file for {savedBooking.fullName} · {savedBooking.program}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-champagne text-on-champagne text-sm tracking-wide rounded-xs transition-colors duration-150 hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>
                {savedBooking
                  ? 'View Your Strategy Session Request'
                  : 'Claim Your Complimentary Strategy Session'}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
