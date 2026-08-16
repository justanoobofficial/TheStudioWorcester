import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import { IMAGES, SITE } from "../data/site";
import Reveal from "./Reveal";

const FEATURES = [
  "Bespoke colour & styling, tailored to you",
  "A calm, relaxed space that feels like home",
  "Warm, lovely staff you'll look forward to seeing",
  "Premium products — including GLOWWA hair food",
];

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-cream py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Images */}
        <Reveal className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem]">
              <img
                src={IMAGES.aboutMain}
                alt="Stylists at The Studio Worcester colouring a client's hair"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            {/* floating small image */}
            <div className="absolute -right-4 -bottom-10 hidden w-44 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl shadow-espresso/25 sm:block md:w-56">
              <img
                src={IMAGES.aboutSmall}
                alt="Bright salon interior at The Studio Worcester"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            {/* rating badge */}
            <div className="absolute -top-6 -left-3 flex animate-float items-center gap-3 rounded-2xl bg-espresso px-5 py-4 text-cream shadow-xl shadow-espresso/30 md:-left-8">
              <div className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <div className="leading-tight">
                <p className="font-display text-2xl font-semibold">{SITE.rating}</p>
                <p className="text-[10px] tracking-[0.18em] text-cream/70 uppercase">
                  {SITE.reviewCount} reviews
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.32em] text-clay uppercase">
              <span className="h-px w-10 bg-clay" />
              Welcome to the studio
            </p>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold text-espresso sm:text-5xl lg:text-[3.4rem]">
              A calm, creative space in the heart of{" "}
              <em className="text-clay">Worcester</em>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-7 text-lg leading-relaxed font-light text-cocoa">
              Step in off Trinity Street and you'll find a genuinely relaxing,
              chilled place — the kind of salon where the kettle's always on,
              the playlist's always good, and the staff always make you feel at
              home.
            </p>
            <p className="mt-4 text-lg leading-relaxed font-light text-cocoa">
              Whether it's a full transformation, a quick fringe trim or a
              little beauty treat, everything happens under one roof — and
              every visit starts with a proper chat about you.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-8 space-y-3.5">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[15px] text-espresso">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-clay" strokeWidth={1.8} />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-4 text-sm font-semibold tracking-[0.12em] text-cream uppercase shadow-xl shadow-espresso/20 transition-all hover:bg-clay"
              >
                Book your visit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <div className="font-display text-2xl text-taupe italic">
                — the Studio team
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
