import { useEffect, useState } from "react";
import { Menu, Phone, Scissors, Star, X } from "lucide-react";
import { SITE } from "../data/site";
import { cn } from "../utils/cn";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Offers", href: "#offers" },
  { label: "Reviews", href: "#reviews" },
  { label: "Journal", href: "#journal" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement bar */}
      <div
        className={cn(
          "overflow-hidden bg-espresso text-cream transition-all duration-500",
          scrolled ? "max-h-0" : "max-h-12"
        )}
      >
        <p className="flex items-center justify-center gap-2 px-4 py-2 text-center text-[11px] font-medium tracking-[0.18em] uppercase sm:text-xs">
          <Star className="h-3.5 w-3.5 shrink-0 text-gold" fill="currentColor" />
          <span className="truncate">
            Now an official GLOWWA stockist — healthy hair from within
          </span>
          <a
            href="#offers"
            className="hidden shrink-0 text-gold underline-offset-4 hover:underline sm:inline"
          >
            Find out more
          </a>
        </p>
      </div>

      {/* Main nav */}
      <div
        className={cn(
          "transition-all duration-500",
          scrolled || open
            ? "border-b border-sand/70 bg-cream/95 shadow-[0_10px_40px_-20px_rgba(37,28,19,0.35)] backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-3">
            <span
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500",
                scrolled || open ? "bg-clay text-cream" : "bg-cream/90 text-espresso"
              )}
            >
              <Scissors className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={cn(
                  "font-display text-xl sm:text-2xl font-semibold tracking-wide transition-colors duration-500",
                  scrolled || open ? "text-espresso" : "text-cream"
                )}
              >
                The Studio
              </span>
              <span
                className={cn(
                  "mt-1 text-[10px] font-medium tracking-[0.42em] uppercase transition-colors duration-500",
                  scrolled || open ? "text-clay" : "text-gold"
                )}
              >
                Worcester
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 lg:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[13px] font-medium tracking-[0.14em] uppercase transition-colors",
                  scrolled || open
                    ? "text-cocoa hover:text-clay"
                    : "text-cream/85 hover:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <a
              href={SITE.phoneHref}
              className={cn(
                "hidden items-center gap-2 text-sm font-medium transition-colors xl:flex",
                scrolled || open ? "text-espresso hover:text-clay" : "text-cream/90 hover:text-white"
              )}
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "rounded-full px-3 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-[13px] font-semibold tracking-[0.12em] uppercase transition-all duration-300",
                scrolled || open
                  ? "bg-clay text-cream shadow-lg shadow-clay/25 hover:bg-clay-dark"
                  : "bg-cream text-espresso hover:bg-gold"
              )}
            >
              Book now
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden",
                scrolled || open ? "text-espresso hover:bg-sand/60" : "text-cream hover:bg-cream/15"
              )}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={cn(
            "grid overflow-hidden transition-all duration-500 lg:hidden",
            open ? "grid-rows-[1fr] border-t border-sand/70" : "grid-rows-[0fr]"
          )}
        >
          <div className="min-h-0">
            <div className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium tracking-[0.14em] uppercase text-cocoa transition-colors hover:bg-ivory hover:text-clay"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SITE.phoneHref}
                className="mt-2 flex items-center justify-center gap-2 rounded-full border border-sand px-4 py-3 text-sm font-semibold text-espresso"
              >
                <Phone className="h-4 w-4 text-clay" />
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
