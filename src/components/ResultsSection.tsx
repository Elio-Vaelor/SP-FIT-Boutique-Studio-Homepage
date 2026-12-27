import { useState } from 'react';
import { Star, StarHalf, Check } from 'lucide-react';
import { CLIENT_REVIEWS, ReviewFilter, STUDIO_INFO } from '../data/studioData';

const FILTER_OPTIONS: { id: ReviewFilter; label: string }[] = [
  { id: 'all', label: 'All Results' },
  { id: '1-on-1', label: '1-on-1 Coaching' },
  { id: 'small-group', label: 'Small-Group' },
];

export function ResultsSection() {
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>('all');

  const filteredReviews =
    activeFilter === 'all'
      ? CLIENT_REVIEWS
      : CLIENT_REVIEWS.filter((review) => review.filterKey === activeFilter);

  return (
    <section id="results" className="bg-light-surface text-light-on-surface py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-light-outline-variant">
          <div className="flex flex-col gap-2">
            <span className="text-xs tracking-[0.12em] uppercase text-light-secondary">
              Client Results
            </span>
            <h2 className="font-headline text-3xl md:text-[40px] leading-[1.15] tracking-[-0.015em] font-semibold text-light-on-surface text-balance">
              Proven Transformations in West Austin
            </h2>
          </div>

          <div className="flex items-center gap-4 bg-light-surface-container-low border border-light-outline-variant rounded-sm px-5 py-3 self-start md:self-auto">
            <span className="inline-flex items-center justify-center px-3 py-1 bg-obsidian text-champagne-light rounded-xs font-mono text-sm font-medium tabular-nums">
              {STUDIO_INFO.rating}
            </span>
            <div className="flex flex-col">
              <div
                className="flex items-center gap-0.5 text-champagne"
                aria-label={`${STUDIO_INFO.rating} out of 5 stars on Google`}
              >
                <Star className="h-4 w-4 fill-champagne" aria-hidden="true" />
                <Star className="h-4 w-4 fill-champagne" aria-hidden="true" />
                <Star className="h-4 w-4 fill-champagne" aria-hidden="true" />
                <Star className="h-4 w-4 fill-champagne" aria-hidden="true" />
                <StarHalf className="h-4 w-4 fill-champagne" aria-hidden="true" />
              </div>
              <span className="text-[13px] text-light-on-surface-variant">
                Google Rating · Verified Studio Clients
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter client transformations by coaching format"
            className="inline-flex items-center gap-1 p-1 bg-light-surface-container-low border border-light-outline-variant rounded-sm"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-1.5 text-xs tracking-wide rounded-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne ${
                    isSelected
                      ? 'bg-obsidian text-dark-on-surface'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-light-on-surface-variant tabular-nums">
            Showing {filteredReviews.length} of {CLIENT_REVIEWS.length} verified client stories
          </span>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 items-stretch ${
            filteredReviews.length === 1
              ? 'md:grid-cols-1 max-w-xl'
              : filteredReviews.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-3'
          }`}
        >
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 gap-6 h-full"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-0.5 text-champagne"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-champagne"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-sm font-medium text-light-secondary tabular-nums whitespace-nowrap shrink-0">
                    {review.metric}
                  </span>
                </div>

                <p className="text-[15px] leading-relaxed text-light-on-surface text-pretty">
                  {review.quote}
                </p>
              </div>

              <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="font-headline text-lg font-semibold text-light-on-surface leading-snug">
                    {review.name}
                  </span>
                  <span className="text-[13px] text-light-on-surface-variant">
                    {review.neighborhood} · {review.program}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs text-light-secondary whitespace-nowrap shrink-0">
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Verified
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
