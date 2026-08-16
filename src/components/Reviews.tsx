import { ArrowUpRight, BadgeCheck, Quote, Star } from "lucide-react";
import { RATING_BARS, REVIEWS, SITE } from "../data/site";
import Reveal from "./Reveal";

function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function Stars({ size = "h-4 w-4" }: { size?: string }) {
  return (
    <span className="flex text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

export default function Reviews() {
  const total = SITE.reviewCount;

  return (
    <section id="reviews" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.32em] text-clay uppercase">
            <span className="h-px w-10 bg-clay" />
            Reviews
            <span className="h-px w-10 bg-clay" />
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold text-espresso sm:text-5xl">
            Loved by <em className="text-clay">Worcester</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          {/* Summary card */}
          <Reveal>
            <div className="flex h-full flex-col rounded-[1.75rem] border border-sand/70 bg-ivory p-8 lg:p-10">
              <div className="flex items-center gap-3">
                <GoogleG className="h-9 w-9" />
                <div>
                  <p className="font-semibold text-espresso">Google Reviews</p>
                  <p className="text-xs tracking-wide text-taupe">
                    The Studio Worcester · Hair salon
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-end gap-5">
                <p className="font-display text-7xl leading-none font-semibold text-espresso">
                  {SITE.rating}
                </p>
                <div className="pb-1.5">
                  <Stars size="h-5 w-5" />
                  <p className="mt-2 text-sm text-taupe">
                    Based on {total} Google reviews
                  </p>
                </div>
              </div>

              {/* Distribution bars */}
              <div className="mt-8 space-y-2.5">
                {RATING_BARS.map((bar) => (
                  <div key={bar.stars} className="flex items-center gap-3">
                    <span className="w-3 text-sm font-medium text-cocoa">{bar.stars}</span>
                    <Star className="h-3.5 w-3.5 text-gold" fill="currentColor" strokeWidth={0} />
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand/80">
                      <div
                        className="h-full rounded-full bg-clay transition-all duration-1000"
                        style={{ width: `${(bar.count / total) * 100}%` }}
                      />
                    </div>
                    <span className="w-6 text-right text-xs text-taupe">{bar.count}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-sand/70 pt-7">
                <a
                  href={SITE.googleReviewsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold tracking-[0.12em] text-cream uppercase transition-colors hover:bg-clay"
                >
                  Rate & review on Google
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={SITE.googleReviewsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-sm font-medium text-clay underline-offset-4 hover:underline"
                >
                  More Google reviews →
                </a>
              </div>
            </div>
          </Reveal>

          {/* Quote cards */}
          <div className="grid content-start gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-3">
            {REVIEWS.map((review, i) => (
              <Reveal
                key={review.quote}
                delay={i * 120}
                className={
                  "flex flex-col rounded-[1.75rem] border border-sand/70 bg-white p-7 shadow-[0_20px_45px_-30px_rgba(37,28,19,0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_55px_-30px_rgba(37,28,19,0.35)]" +
                  (i === 1 ? " xl:translate-y-6" : "")
                }
              >
                <Quote className="h-8 w-8 text-sand" fill="currentColor" strokeWidth={0} />
                <div className="mt-4">
                  <Stars />
                </div>
                <p className="mt-4 flex-1 font-display text-[1.35rem] leading-snug font-medium text-espresso italic">
                  “{review.quote}”
                </p>
                <p className="mt-5 text-sm text-taupe">{review.detail}</p>
                <p className="mt-4 flex items-center gap-2 border-t border-sand/60 pt-4 text-xs font-semibold tracking-[0.16em] text-cocoa uppercase">
                  <BadgeCheck className="h-4 w-4 text-clay" />
                  Verified Google review
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
