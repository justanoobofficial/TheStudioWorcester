import { ArrowRight, Clock, MapPin, Phone, Star } from "lucide-react";
import { IMAGES, SITE } from "../data/site";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="The elegant interior of The Studio Worcester salon"
          className="h-full w-full animate-kenburns object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-espresso via-espresso/55 to-espresso/30" />
        <div className="absolute inset-0 bg-linear-to-r from-espresso/70 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-40 pb-28 lg:px-8">
        <div className="max-w-3xl">
          {/* Rating pill */}
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-cream/25 bg-espresso/30 px-4 py-2 backdrop-blur-sm">
            <span className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span className="text-sm font-medium text-cream">
              {SITE.rating} · {SITE.reviewCount} Google reviews
            </span>
          </div>

          {/* Heading */}
          <h1
            className="animate-fade-up mt-6 font-display text-6xl leading-[0.95] font-semibold text-cream sm:text-7xl lg:text-[6.5rem]"
            style={{ animationDelay: "120ms" }}
          >
            Hair & beauty,
            <br />
            <em className="text-gold">under one roof.</em>
          </h1>

          <p
            className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed font-light text-cream/85 sm:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            {SITE.tagline} Colour, balayage, styling, waxing and more — in the
            heart of Worcester, at {SITE.shortName}.
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-clay px-8 py-4 text-sm font-semibold tracking-[0.12em] text-cream uppercase shadow-xl shadow-clay/30 transition-all hover:bg-clay-dark hover:shadow-clay/40"
            >
              Book your visit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-8 py-4 text-sm font-semibold tracking-[0.12em] text-cream uppercase backdrop-blur-sm transition-all hover:border-cream hover:bg-cream/10"
            >
              Explore services
            </a>
          </div>

          {/* Info chips */}
          <div
            className="animate-fade-up mt-14 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream/80"
            style={{ animationDelay: "480ms" }}
          >
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold" />
              Opens 9 am · Tue–Sat
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" />
              {SITE.addressShort}, {SITE.postcode}
            </span>
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-2 transition-colors hover:text-cream"
            >
              <Phone className="h-4 w-4 text-gold" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
