import { MapPin, Phone, Scissors, Star } from "lucide-react";
import { SERVICE_GROUPS, SITE } from "../data/site";
import { FacebookIcon, InstagramIcon } from "./BrandIcons";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Offers", href: "#offers" },
  { label: "Reviews", href: "#reviews" },
  { label: "Journal", href: "#journal" },
  { label: "Visit", href: "#visit" },
];

export default function Footer() {
  return (
    <footer className="bg-espresso pb-24 text-cream md:pb-0">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-clay text-cream">
                <Scissors className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-semibold tracking-wide">
                  The Studio
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.42em] text-gold uppercase">
                  Worcester
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed font-light text-cream/65">
              All your hair & beauty treatments under one roof. A calm,
              relaxing salon in the heart of Worcester — rated{" "}
              <span className="font-semibold text-gold">
                {SITE.rating}★ by {SITE.reviewCount} Google reviewers
              </span>
              .
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-all hover:border-gold hover:bg-gold/10 hover:text-gold"
              >
                <InstagramIcon className="h-5 w-5" strokeWidth={1.7} />
              </a>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-all hover:border-gold hover:bg-gold/10 hover:text-gold"
              >
                <FacebookIcon className="h-5 w-5" strokeWidth={1.7} />
              </a>
              <a
                href={SITE.phoneHref}
                aria-label="Call us"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-all hover:border-gold hover:bg-gold/10 hover:text-gold"
              >
                <Phone className="h-5 w-5" strokeWidth={1.7} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-[15px] text-cream/70 transition-colors hover:text-cream"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">
              Services
            </h4>
            <ul className="mt-5 space-y-3">
              {SERVICE_GROUPS.flatMap((g) => g.items)
                .slice(0, 7)
                .map((s) => (
                  <li key={s.name}>
                    <a
                      href="#services"
                      className="text-[15px] text-cream/70 transition-colors hover:text-cream"
                    >
                      {s.name}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">
              Find us
            </h4>
            <ul className="mt-5 space-y-4 text-[15px] text-cream/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.7} />
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-cream"
                >
                  {SITE.address}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.7} />
                <a href={SITE.phoneHref} className="transition-colors hover:text-cream">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Star className="mt-0.5 h-4 w-4 shrink-0 text-gold" fill="currentColor" strokeWidth={0} />
                <span>
                  Rated {SITE.rating} · {SITE.reviewCount} Google reviews
                </span>
              </li>
            </ul>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex rounded-full bg-clay px-7 py-3.5 text-[13px] font-semibold tracking-[0.14em] text-cream uppercase shadow-lg shadow-clay/25 transition-colors hover:bg-clay-dark"
            >
              Book an appointment
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-[13px] text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} The Studio Worcester · All rights
            reserved.
          </p>
          <p className="flex items-center gap-1.5">
            9 Trinity St, Worcester WR1 2PW ·{" "}
            <span className="text-gold/80">Made with 🤍 in Worcester</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
