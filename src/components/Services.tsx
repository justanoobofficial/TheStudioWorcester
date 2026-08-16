import {
  ArrowRight,
  Baby,
  Brush,
  Crown,
  Droplets,
  Eye,
  Feather,
  Flower2,
  Footprints,
  Heart,
  Layers,
  Leaf,
  Palette,
  Phone,
  Scissors,
  Sparkles,
  Sun,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { SERVICE_GROUPS, SITE, type ServiceItem } from "../data/site";
import Reveal from "./Reveal";

const ICONS: Record<string, LucideIcon> = {
  palette: Palette,
  brush: Brush,
  sun: Sun,
  layers: Layers,
  scissors: Scissors,
  wind: Wind,
  crown: Crown,
  waves: Waves,
  heart: Heart,
  baby: Baby,
  droplets: Droplets,
  eye: Eye,
  feather: Feather,
  footprints: Footprints,
  leaf: Leaf,
  flower: Flower2,
  sparkles: Sparkles,
};

function ServiceRow({ item }: { item: ServiceItem }) {
  const Icon = ICONS[item.icon] ?? Sparkles;
  return (
    <li className="group flex items-center gap-3.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory text-clay transition-colors group-hover:bg-clay group-hover:text-cream">
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
      </span>
      <div>
        <p className="text-[15px] font-medium text-espresso">{item.name}</p>
        <p className="text-[13px] text-taupe">{item.blurb}</p>
      </div>
    </li>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.32em] text-clay uppercase">
            <span className="h-px w-10 bg-clay" />
            Our services
            <span className="h-px w-10 bg-clay" />
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold text-espresso sm:text-5xl">
            Everything your hair & beauty needs,{" "}
            <em className="text-clay">under one roof</em>
          </h2>
          <p className="mt-5 text-lg font-light text-cocoa">
            From colour and cuts to waxing and pedicures — fifteen-plus
            treatments, one beautifully calm studio.
          </p>
        </Reveal>

        {/* Groups */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {SERVICE_GROUPS.map((group, gi) => {
            const GroupIcon = ICONS[group.icon] ?? Sparkles;
            return (
              <Reveal
                key={group.category}
                delay={gi * 100}
                className="group rounded-[1.75rem] border border-sand/70 bg-cream p-8 shadow-[0_20px_50px_-30px_rgba(37,28,19,0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(37,28,19,0.35)] lg:p-10"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-espresso text-gold">
                    <GroupIcon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-espresso">
                      {group.category}
                    </h3>
                    <p className="text-sm text-taupe">{group.note}</p>
                  </div>
                </div>
                <ul className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <ServiceRow key={item.name} item={item} />
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        {/* Footer note */}
        <Reveal delay={150} className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="max-w-xl text-[15px] text-cocoa">
            Can't see what you're after? We love a challenge — call the studio
            and we'll make it happen.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-cream px-7 py-3.5 text-sm font-semibold tracking-[0.12em] text-espresso uppercase transition-all hover:border-espresso"
            >
              <Phone className="h-4 w-4 text-clay" />
              {SITE.phone}
            </a>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-clay px-7 py-3.5 text-sm font-semibold tracking-[0.12em] text-cream uppercase shadow-lg shadow-clay/25 transition-all hover:bg-clay-dark"
            >
              Book a treatment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
