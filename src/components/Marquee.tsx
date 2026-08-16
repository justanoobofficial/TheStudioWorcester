const ITEMS = [
  "Balayage",
  "Hair Colouring",
  "Blow Dry",
  "Updos",
  "Curly Hair",
  "Hair Extensions",
  "Beard Trims",
  "Eyebrow Threading",
  "Body Waxing",
  "Pedicure",
  "Children's Cuts",
  "Fringe Trims",
  "GLOWWA",
  "Highlights",
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden bg-espresso py-5">
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {ITEMS.map((item) => (
              <span
                key={`${half}-${item}`}
                className="flex items-center gap-8 pr-8 text-sm font-medium tracking-[0.28em] whitespace-nowrap text-cream/70 uppercase"
              >
                {item}
                <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-espresso to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-espresso to-transparent" />
    </div>
  );
}
