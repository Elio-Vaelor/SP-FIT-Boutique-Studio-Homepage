import { ArrowRight, Star, Lock, Activity } from 'lucide-react';
import { HERO_IMAGE, STUDIO_INFO } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-obsidian text-dark-on-surface overflow-hidden border-b border-dark-outline-variant"
    >
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE}
          alt="SP FIT private boutique strength training studio in West Austin"
          fallbackTitle="SP FIT West Austin Studio"
          dark
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/45"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24 lg:py-28">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-champagne shrink-0" aria-hidden="true" />
            <span className="text-xs tracking-[0.12em] uppercase text-champagne-light tabular-nums">
              {STUDIO_INFO.subBrand} · 1611 W 5th St · Downtown &amp; West Austin
            </span>
          </div>

          <h1 className="font-headline text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] tracking-[-0.02em] font-semibold text-dark-on-surface text-balance">
            Precision Personal Training &amp; Sculpted Results in West Austin
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-dark-on-surface-variant max-w-2xl text-pretty">
            Experience customized 1-on-1 coaching, clinical-grade body composition tracking, and a
            private, appointment-only studio environment engineered for sustainable transformation.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-champagne text-on-champagne text-sm tracking-wide rounded-xs transition-colors duration-150 hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne cursor-pointer"
            >
              <span>Claim Your Complimentary Strategy Session</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="pt-6 mt-2 border-t border-dark-outline-variant flex flex-wrap items-center gap-x-8 gap-y-3">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-champagne fill-champagne shrink-0" aria-hidden="true" />
              <span className="font-mono text-sm font-medium text-dark-on-surface tabular-nums">
                {STUDIO_INFO.rating}
              </span>
              <span className="text-[13px] text-dark-on-surface-variant">Google Rating</span>
            </div>

            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span className="text-[13px] text-dark-on-surface-variant">
                Private Appointment-Only Floor
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span className="text-[13px] text-dark-on-surface-variant">
                Bi-Weekly Body Composition Scans
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
