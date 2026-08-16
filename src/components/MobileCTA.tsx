import { CalendarCheck, Phone } from "lucide-react";
import { SITE } from "../data/site";

export default function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand/70 bg-cream/95 p-3 shadow-[0_-10px_30px_-15px_rgba(37,28,19,0.3)] backdrop-blur-md md:hidden">
      <div className="flex gap-3">
        <a
          href={SITE.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-espresso/15 bg-white px-5 py-3.5 text-[13px] font-semibold tracking-[0.1em] text-espresso uppercase"
        >
          <Phone className="h-4 w-4 text-clay" />
          Call
        </a>
        <a
          href={SITE.bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-clay px-5 py-3.5 text-[13px] font-semibold tracking-[0.1em] text-cream uppercase shadow-lg shadow-clay/30"
        >
          <CalendarCheck className="h-4 w-4" />
          Book now
        </a>
      </div>
    </div>
  );
}
