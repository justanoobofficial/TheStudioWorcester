import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { HOURS, SITE } from "../data/site";
import { FacebookIcon, InstagramIcon } from "./BrandIcons";
import Reveal from "./Reveal";

export default function Visit() {
  const todayIndex = (new Date().getDay() + 6) % 7; // Monday = 0

  return (
    <section id="visit" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.32em] text-clay uppercase">
            <span className="h-px w-10 bg-clay" />
            Visit us
            <span className="h-px w-10 bg-clay" />
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold text-espresso sm:text-5xl">
            Find the studio on <em className="text-clay">Trinity Street</em>
          </h2>
          <p className="mt-5 text-lg font-light text-cocoa">
            Right in the heart of Worcester — easy to find, easier to love.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Info cards */}
          <div className="grid content-start gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[1.5rem] border border-sand/70 bg-ivory p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-gold">
                  <MapPin className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-espresso">
                  Address
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-cocoa">
                  {SITE.address}
                </p>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-clay underline-offset-4 hover:underline"
                >
                  Get directions <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="h-full rounded-[1.5rem] border border-sand/70 bg-ivory p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-gold">
                  <Phone className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-espresso">
                  Call us
                </h3>
                <a
                  href={SITE.phoneHref}
                  className="mt-2 block text-[15px] text-cocoa transition-colors hover:text-clay"
                >
                  {SITE.phone}
                </a>
                <p className="mt-3 text-[13px] text-taupe">
                  Don't hesitate to DM or call to book.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="h-full rounded-[1.5rem] border border-sand/70 bg-ivory p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-gold">
                  <CalendarCheck className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-espresso">
                  Book online
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-cocoa">
                  Book your treatments via MyAppoint in a couple of taps.
                </p>
                <a
                  href={SITE.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-clay underline-offset-4 hover:underline"
                >
                  Open MyAppoint <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={270}>
              <div className="h-full rounded-[1.5rem] border border-sand/70 bg-ivory p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-gold">
                  <Clock className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-espresso">
                  Opening hours
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {HOURS.map((h) => (
                    <li
                      key={h.day}
                      className={
                        "flex items-center justify-between text-[13.5px] " +
                        (h.time === "Closed"
                          ? "text-taupe"
                          : h.day === HOURS[todayIndex].day
                            ? "font-semibold text-clay"
                            : "text-cocoa")
                      }
                    >
                      <span>{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[12px] text-taupe">
                  Evening appointments available — call to check availability.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={150} className="flex flex-col gap-5">
            <div className="relative min-h-[24rem] flex-1 overflow-hidden rounded-[1.75rem] border border-sand/70 shadow-[0_25px_60px_-35px_rgba(37,28,19,0.45)]">
              <iframe
                title="Map showing The Studio Worcester at 9 Trinity St, Worcester WR1 2PW"
                src={SITE.mapsEmbed}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold tracking-[0.1em] text-cream uppercase transition-colors hover:bg-clay"
              >
                <InstagramIcon className="h-4 w-4" /> DM us on Instagram
              </a>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-espresso/15 bg-white px-6 py-3.5 text-sm font-semibold tracking-[0.1em] text-espresso uppercase transition-colors hover:border-espresso"
              >
                <FacebookIcon className="h-4 w-4" /> Facebook
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
