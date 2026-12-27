import { useState } from 'react';
import { MapPin, Clock, Copy, Check, ExternalLink } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback selection copy ignored gracefully in restricted iframes
      setCopied(false);
    }
  };

  return (
    <footer
      id="location"
      className="bg-obsidian text-dark-on-surface border-t border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-dark-outline-variant">
          {/* Column 1: Brand Summary */}
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-headline text-[22px] font-semibold text-dark-on-surface">
                {STUDIO_INFO.brand}
              </span>
              <span className="text-xs tracking-[0.12em] uppercase text-champagne-light">
                {STUDIO_INFO.subBrand}
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-dark-on-surface-variant max-w-xs text-pretty">
              Downtown &amp; West Austin’s private studio for precision personal training,
              small-group strength, and measurable body transformation.
            </p>
          </div>

          {/* Column 2: West 5th Street Address */}
          <div className="flex flex-col gap-3">
            <span className="text-xs tracking-[0.12em] uppercase text-champagne-light">
              Studio Address
            </span>

            <div className="flex items-start gap-2.5 text-dark-on-surface">
              <MapPin className="h-4 w-4 text-champagne mt-1 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-2">
                <address className="not-italic text-[15px] leading-snug tabular-nums">
                  {STUDIO_INFO.addressLine1}
                  <br />
                  {STUDIO_INFO.addressLine2}
                </address>

                <div className="flex items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 text-dark-on-surface-variant hover:text-champagne-light transition-colors duration-150 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
                        <span className="text-champagne-light">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>

                  <a
                    href={STUDIO_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-dark-on-surface-variant hover:text-champagne-light transition-colors duration-150"
                  >
                    <span>Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-dark-on-surface-variant">
              <Clock className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span className="text-[13px] tabular-nums">{STUDIO_INFO.hours}</span>
            </div>
          </div>

          {/* Column 3: Navigation */}
          <div className="flex flex-col gap-3">
            <span className="text-xs tracking-[0.12em] uppercase text-champagne-light">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              <a
                href="#programs"
                className="text-[13px] text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-150"
              >
                Training Programs
              </a>
              <a
                href="#results"
                className="text-[13px] text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-150"
              >
                Client Results
              </a>
              <a
                href="#studio"
                className="text-[13px] text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-150"
              >
                Private Studio
              </a>
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-left text-[13px] text-champagne-light hover:text-champagne transition-colors duration-150 cursor-pointer"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-dark-on-surface-variant">
          <span className="text-[13px] tabular-nums">
            © 2026 {STUDIO_INFO.brand} ({STUDIO_INFO.subBrand}) · {STUDIO_INFO.addressLine1},
            Austin, TX
          </span>
          <span className="font-mono text-sm font-medium text-champagne-light tabular-nums">
            {STUDIO_INFO.rating} ★ Google Rated
          </span>
        </div>
      </div>
    </footer>
  );
}
