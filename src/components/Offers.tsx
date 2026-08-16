import { ArrowUpRight, Gift, Sparkles, Ticket } from "lucide-react";
import { IMAGES, SITE } from "../data/site";
import Reveal from "./Reveal";

const OFFERS = [
  {
    tag: "New in",
    title: "GLOWWA has landed",
    text: "We're now an official GLOWWA stockist. Healthy, beautiful hair starts from within — grab your hair food in-store or DM us to order.",
    image: IMAGES.glowwa,
    alt: "GLOWWA hair food products at The Studio Worcester",
    cta: "DM to order",
    href: SITE.instagramUrl,
    accent: true,
  },
  {
    tag: "Offer",
    title: "Free treatment with our juniors",
    text: "FREE Hair Treatment with every Wash & Blow Dry booked with our talented junior stylists. Treat your hair to the care it deserves.",
    image: IMAGES.blowdry,
    alt: "A stylist blow drying a client's hair at The Studio Worcester",
    cta: "Book now",
    href: SITE.bookingUrl,
  },
  {
    tag: "Limited edition",
    title: "STRAWA × Studio travel cup",
    text: "Our hot-and-cold travel tumbler, in limited numbers. Perfect for salon days, school runs and everything in between. Grab yours while they last.",
    image: IMAGES.shelves,
    alt: "Salon shelves stocked with products at The Studio Worcester",
    cta: "Get yours",
    href: SITE.instagramUrl,
  },
];

export default function Offers() {
  return (
    <section id="offers" className="relative overflow-hidden bg-espresso py-24 lg:py-32">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-clay/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 left-0 h-[24rem] w-[24rem] rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.32em] text-gold uppercase">
              <span className="h-px w-10 bg-gold" />
              What's new at the studio
            </p>
            <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.05] font-semibold text-cream sm:text-5xl">
              Fresh off the salon floor
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-cream/60">
            New products, new offers, new reasons to book. Here's what the
            Studio has been up to lately.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {OFFERS.map((offer, i) => (
            <Reveal
              key={offer.title}
              delay={i * 120}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-cream transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/40"
            >
              <div className="relative overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-espresso/85 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-gold uppercase backdrop-blur-sm">
                  {offer.accent ? <Sparkles className="h-3 w-3" /> : <Ticket className="h-3 w-3" />}
                  {offer.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-2xl font-semibold text-espresso">
                  {offer.title}
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed font-light text-cocoa">
                  {offer.text}
                </p>
                <a
                  href={offer.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-clay uppercase transition-colors hover:text-clay-dark"
                >
                  {offer.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-14">
          <div className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-cream/10 bg-cream/5 px-8 py-7 backdrop-blur-sm md:flex-row">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Gift className="h-5 w-5" />
              </span>
              <p className="text-[15px] text-cream/85">
                <span className="font-semibold text-cream">Can't decide?</span>{" "}
                DM us on Instagram — we'll help you pick the perfect treatment.
              </p>
            </div>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold tracking-[0.12em] text-espresso uppercase transition-colors hover:bg-gold"
            >
              <Sparkles className="h-4 w-4" />
              @{SITE.instagramHandle}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
